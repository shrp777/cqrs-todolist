import type {
  TaskQueryRepository,
  TaskView
} from "@domain/repositories/TaskQueryRepository";
import { FindTaskByIdQuery } from "@application/queries/find-task-by-id/FindTaskByIdQuery";

export class FindTaskByIdHandler {
  constructor(private readonly repository: TaskQueryRepository) {}

  async execute(query: FindTaskByIdQuery): Promise<TaskView | null> {
    return this.repository.findById(query.taskId);
  }
}
