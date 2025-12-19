import api from "./api";
import { Task } from "../types/TaskType";
import { FilterType } from "../types/FilterType";
import { TaskFormPayload } from "../types/TaskPayloadType";

// Função para tasks com filtros
export const getTasks = async (filters?: FilterType): Promise<Task[]> => {
  const response = await api.get<Task[]>("/tasks", { params: filters });
  return response.data;
};

// Obter uma task por id
export const getTaskById = async (id: string): Promise<Task> => {
  const response = await api.get<Task>(`/tasks/${id}`);
  return response.data;
};

// Criar task
export const createTask = async (task:TaskFormPayload): Promise<Task> => {
  const response = await api.post<Task>("/tasks", task);
  return response.data;
};

// Atualizar task
export const updateTask = async (id: string, task: TaskFormPayload): Promise<Task> => {
  const response = await api.patch<Task>(`/tasks/${id}`, task);
  return response.data;
};

// Deletar task
export const deleteTask = async (id: string): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};

// Atualizar status da task
export const updateTaskStatus = async (id: string, status: string): Promise<Task> => {
  const response = await api.patch<Task>(`/tasks/${id}/status`, { status });
  return response.data;
};
