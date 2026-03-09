import type { TaskCommandRepository } from "@domain/repositories/TaskCommandRepository";
import { DeleteTaskCommand } from "@application/commands/delete-task/DeleteTaskCommand";
import { IDeleteTaskHandler } from "@application/commands/delete-task/IDeleteTaskHandler";

export class DeleteTaskHandler implements IDeleteTaskHandler {
  constructor(private readonly repository: TaskCommandRepository) {}

  async execute(command: DeleteTaskCommand): Promise<void> {
    const task = await this.repository.findById(command.taskId);

    if (!task) {
      throw new Error("Task not found.");
    }

    await this.repository.delete(command.taskId);
  }
}
