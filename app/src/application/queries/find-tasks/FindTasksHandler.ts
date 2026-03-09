import type {
  TaskQueryRepository,
  TaskView
} from "@domain/repositories/TaskQueryRepository";
import { FindTasksQuery } from "@application/queries/find-tasks/FindTasksQuery";

export class FindTasksHandler {
  constructor(private readonly repository: TaskQueryRepository) {}

  async execute(_: FindTasksQuery): Promise<TaskView[]> {
    return this.repository.findAll();
  }
}
