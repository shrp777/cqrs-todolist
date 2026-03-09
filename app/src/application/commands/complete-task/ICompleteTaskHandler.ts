import { CompleteTaskCommand } from "@application/commands/complete-task/CompleteTaskCommand";

export interface ICompleteTaskHandler {
  execute(command: CompleteTaskCommand): Promise<void>;
}
