import type { Task } from "@domain/entities/Task";

export interface TaskCommandRepository {
  save(task: Task): Promise<void>;
  findById(id: string): Promise<Task | null>;
  delete(id: string): Promise<void>;
}
