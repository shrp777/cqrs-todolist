import type { TaskView } from "@domain/repositories/TaskView";

export interface ITaskService {
  createTask(title: string, content?: string): Promise<{ id: string }>;
  completeTask(id: string): Promise<void>;
  deleteTask(id: string): Promise<void>;
  findTaskById(id: string): Promise<TaskView | null>;
  findTasks(): Promise<TaskView[]>;
}
