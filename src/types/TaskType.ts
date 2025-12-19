import { TaskPriority } from "../enums/TaskEnum";
import { TaskStatus } from "../enums/TaskEnum";
import { Category } from "./CategoryType"

export type Task = {
  id: string;
  title: string;
  description: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  userId: string;
  categories: Category[];
  createdAt: string;
  updatedAt: string;
};