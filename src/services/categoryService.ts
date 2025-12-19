import api from "./api";
import { Category } from "../types/CategoryType";

// Obter todas as categorias
export const getCategories = async (): Promise<Category[]> => {
  const response = await api.get<Category[]>("/categories");
  return response.data;
};

// Criar uma categoria
export const createCategory = async (name: string): Promise<Category> => {
  const response = await api.post<Category>("/categories", { name });
  return response.data;
};

// Atualizar uma categoria
export const updateCategory = async (id: string, name: string): Promise<Category> => {
  const response = await api.patch<Category>(`/categories/${id}`, { name });
  return response.data;
};

// Deletar uma categoria
export const deleteCategory = async (id: string): Promise<void> => {
  await api.delete(`/categories/${id}`);
};
