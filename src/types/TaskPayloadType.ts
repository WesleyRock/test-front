import { TaskPriority, TaskStatus } from "../enums/TaskEnum";

export type TaskFormPayload = {
  title: string;
  description: string;
  dueDate: string;
  priority: TaskPriority;
  status: TaskStatus;
  categories: string[];
};
