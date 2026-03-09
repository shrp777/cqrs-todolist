import { DeleteTaskCommand } from "@application/commands/delete-task/DeleteTaskCommand";

export interface IDeleteTaskHandler {
  execute(command: DeleteTaskCommand): Promise<void>;
}
