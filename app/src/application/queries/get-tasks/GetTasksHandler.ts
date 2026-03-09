import type {
  TaskQueryRepository,
  TaskView
} from "@domain/repositories/TaskQueryRepository";
import { GetTasksQuery } from "@application/queries/get-tasks/GetTasksQuery";

export class GetTasksHandler {
  constructor(private readonly repository: TaskQueryRepository) {}

  async execute(_: GetTasksQuery): Promise<TaskView[]> {
    return this.repository.findAll();
  }
}
