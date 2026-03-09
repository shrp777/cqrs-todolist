import type { TaskQueryRepository } from "@domain/repositories/TaskQueryRepository";
import type { TaskView } from "@domain/repositories/TaskView";
import { FindTaskByIdQuery } from "@application/queries/find-task-by-id/FindTaskByIdQuery";
import { IFindTaskByIdHandler } from "@application/queries/find-task-by-id/IFindTaskByIdHandler";

export class FindTaskByIdHandler implements IFindTaskByIdHandler {
  constructor(private readonly repository: TaskQueryRepository) {}

  async execute(query: FindTaskByIdQuery): Promise<TaskView | null> {
    return this.repository.findById(query.taskId);
  }
}
