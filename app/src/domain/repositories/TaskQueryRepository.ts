import { TaskView } from "@domain/repositories/TaskView";

export interface TaskQueryRepository {
  findById(id: string): Promise<TaskView | null>;
  findAll(): Promise<TaskView[]>;
}
export { TaskView };
