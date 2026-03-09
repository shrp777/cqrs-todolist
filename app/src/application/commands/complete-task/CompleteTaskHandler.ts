import type { TaskCommandRepository } from "@domain/repositories/TaskCommandRepository";
import { CompleteTaskCommand } from "@application/commands/complete-task/CompleteTaskCommand";
import { ICompleteTaskHandler } from "@application/commands/complete-task/ICompleteTaskHandler";

export class CompleteTaskHandler implements ICompleteTaskHandler {
  constructor(private readonly repository: TaskCommandRepository) {}

  async execute(command: CompleteTaskCommand): Promise<void> {
    const task = await this.repository.findById(command.taskId);

    if (!task) {
      throw new Error("Task not found.");
    }

    task.complete();
    await this.repository.save(task);
  }
}
