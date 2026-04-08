import api from "./api";
import type { LoginPayload, LoginResponse, AuthUser } from "../types/auth";
import { saveToken, saveUser, getUser, getToken, clearSession } from "../utils/storage";

function mapUser(data: LoginResponse): AuthUser {
  return {
    id: data.id,
    username: data.username,
    email: data.email,
    firstName: data.firstName,
    lastName: data.lastName,
    image: data.image,
  };
}

export async function login(payload: LoginPayload) {
  const response = await api.post<LoginResponse>("/auth/login", payload);

  const data = response.data;
  const user = mapUser(data);

  saveToken(data.accessToken);
  saveUser(user);

  return {
    user,
    token: data.accessToken,
  };
}

export function logout() {
  clearSession();
}

export function getStoredUser() {
  return getUser();
}

export function getStoredToken() {
  return getToken();
}

export function isAuthenticated() {
  return !!getToken();
}