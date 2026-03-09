import { FindTaskByIdQuery } from "@application/queries/find-task-by-id/FindTaskByIdQuery";
import { TaskView } from "@domain/repositories/TaskView";

export interface IFindTaskByIdHandler {
  execute(query: FindTaskByIdQuery): Promise<TaskView | null>;
}
