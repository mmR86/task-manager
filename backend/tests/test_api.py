
import pytest
from fastapi.testclient import TestClient
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy.pool import StaticPool

from app.db.base import Base
from app.db.dependencies import get_db
from app.main import app

# A separate in-memory database for tests.
test_engine = create_engine(
    "sqlite://",
    connect_args={"check_same_thread": False},
    poolclass=StaticPool,
)

TestingSessionLocal = sessionmaker(
    bind=test_engine,
    autoflush=False,
    autocommit=False,
)


@pytest.fixture
def client():
    Base.metadata.create_all(bind=test_engine)

    def override_get_db():
        db = TestingSessionLocal()
        try:
            yield db
        finally:
            db.close()

    app.dependency_overrides[get_db] = override_get_db

    with TestClient(app) as test_client:
        yield test_client

    app.dependency_overrides.clear()
    Base.metadata.drop_all(bind=test_engine)


def register_user(client, email="test@example.com"):
    return client.post(
        "/api/v1/auth/register",
        json={
            "email": email,
            "password": "TestPassword123!",
        },
    )


def login_user(client, email="test@example.com"):
    response = client.post(
        "/api/v1/auth/login",
        json={
            "email": email,
            "password": "TestPassword123!",
        },
    )
    return response.json()["access_token"]


def auth_headers(token):
    return {"Authorization": f"Bearer {token}"}


def test_register_user(client):
    response = register_user(client)

    assert response.status_code == 201
    assert response.json()["email"] == "test@example.com"
    assert "hashed_password" not in response.json()


def test_duplicate_registration(client):
    register_user(client)

    response = register_user(client)

    assert response.status_code == 409


def test_login_and_get_current_user(client):
    register_user(client)
    token = login_user(client)

    response = client.get(
        "/api/v1/auth/me",
        headers=auth_headers(token),
    )

    assert response.status_code == 200
    assert response.json()["email"] == "test@example.com"


def test_protected_endpoint_without_token(client):
    response = client.get("/api/v1/auth/me")

    assert response.status_code == 401


def test_task_crud(client):
    register_user(client)
    token = login_user(client)
    headers = auth_headers(token)

    # Create a task.
    response = client.post(
        "/api/v1/items",
        json={
            "title": "Test task",
            "description": "A task created during testing",
        },
        headers=headers,
    )

    assert response.status_code == 201
    item_id = response.json()["id"]

    # List tasks.
    response = client.get("/api/v1/items", headers=headers)

    assert response.status_code == 200
    assert len(response.json()) == 1

    # Update task.
    response = client.patch(
        f"/api/v1/items/{item_id}",
        json={"is_completed": True},
        headers=headers,
    )

    assert response.status_code == 200
    assert response.json()["is_completed"] is True

    # Delete task.
    response = client.delete(
        f"/api/v1/items/{item_id}",
        headers=headers,
    )

    assert response.status_code == 204

    # Confirm task is gone.
    response = client.get("/api/v1/items", headers=headers)

    assert response.status_code == 200
    assert response.json() == []


def test_user_cannot_access_another_users_task(client):
    register_user(client, "first@example.com")
    first_token = login_user(client, "first@example.com")

    response = client.post(
        "/api/v1/items",
        json={"title": "Private task"},
        headers=auth_headers(first_token),
    )

    item_id = response.json()["id"]

    register_user(client, "second@example.com")
    second_token = login_user(client, "second@example.com")

    response = client.get(
        f"/api/v1/items/{item_id}",
        headers=auth_headers(second_token),
    )

    assert response.status_code == 404
