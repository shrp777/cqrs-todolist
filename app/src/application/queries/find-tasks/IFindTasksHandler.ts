import { FindTasksQuery } from "@application/queries/find-tasks/FindTasksQuery";
import { TaskView } from "@domain/repositories/TaskView";

export interface IFindTasksHandler {
  execute(query: FindTasksQuery): Promise<TaskView[]>;
}
