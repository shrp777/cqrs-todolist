import type { TaskCommandRepository } from "@domain/repositories/TaskCommandRepository";
import { DeleteTaskCommand } from "@application/commands/delete-task/DeleteTaskCommand";

export class DeleteTaskHandler {
  constructor(private readonly repository: TaskCommandRepository) {}

  async execute(command: DeleteTaskCommand): Promise<void> {
    const task = await this.repository.findById(command.taskId);

    if (!task) {
      throw new Error("Task not found.");
    }

    await this.repository.delete(command.taskId);
  }
}
