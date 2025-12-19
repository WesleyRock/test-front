import api from "./api";
import { AuthResponse } from "../types/AuthResponse";

// Cadastrar usuario
export const register = async (data: { name: string; email: string; password: string }): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/register", data);
  return response.data;
};

// Login do usuario
export const login = async (data: { email: string; password: string }): Promise<AuthResponse> => {
  const response = await api.post<AuthResponse>("/auth/login", data);
  return response.data;
};