import type { TaskQueryRepository } from "@domain/repositories/TaskQueryRepository";
import type { TaskView } from "@domain/repositories/TaskView";
import { FindTasksQuery } from "@application/queries/find-tasks/FindTasksQuery";
import { IFindTasksHandler } from "@application/queries/find-tasks/IFindTasksHandler";

export class FindTasksHandler implements IFindTasksHandler {
  constructor(private readonly repository: TaskQueryRepository) {}

  async execute(_: FindTasksQuery): Promise<TaskView[]> {
    return this.repository.findAll();
  }
}
