import { apiRequest } from "./api";
import type { Item, ItemCreate, ItemUpdate } from "../types/item";

export function getItems(): Promise<Item[]> {
  return apiRequest<Item[]>("/items");
}

export function createItem(data: ItemCreate): Promise<Item> {
  return apiRequest<Item>("/items", {
    method: "POST",
    body: JSON.stringify(data),
  });
}

export function updateItem(itemId: number, data: ItemUpdate): Promise<Item> {
  return apiRequest<Item>(`/items/${itemId}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });
}

export function deleteItem(itemId: number): Promise<void> {
  return apiRequest<void>(`/items/${itemId}`, {
    method: "DELETE",
  });
}
