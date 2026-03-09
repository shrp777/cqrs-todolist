import { CreateTaskCommand } from "@application/commands/create-task/CreateTaskCommand";
import { CreateTaskResult } from "@application/commands/create-task/CreateTaskResult";

export interface ICreateTaskHandler {
  execute(command: CreateTaskCommand): Promise<CreateTaskResult>;
}
