import { apiRequest } from "./api";
import type { User } from "../types/user";

export function getCurrentUser(): Promise<User> {
  return apiRequest<User>("/auth/me");
}
