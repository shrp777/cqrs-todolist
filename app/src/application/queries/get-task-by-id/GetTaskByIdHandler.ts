import type {
  TaskQueryRepository,
  TaskView
} from "@domain/repositories/TaskQueryRepository";
import { GetTaskByIdQuery } from "@application/queries/get-task-by-id/GetTaskByIdHandlerQuery";

export class GetTaskByIdHandler {
  constructor(private readonly repository: TaskQueryRepository) {}

  async execute(query: GetTaskByIdQuery): Promise<TaskView | null> {
    return this.repository.findById(query.taskId);
  }
}
