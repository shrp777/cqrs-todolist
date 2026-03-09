import { Task } from "@domain/entities/Task";
import type { TaskCommandRepository } from "@domain/repositories/TaskCommandRepository";
import { CreateTaskCommand } from "@application/commands/create-task/CreateTaskCommand";
import { CreateTaskResult } from "./CreateTaskResult";

export class CreateTaskHandler {
  constructor(private readonly repository: TaskCommandRepository) {}

  async execute(command: CreateTaskCommand): Promise<CreateTaskResult> {
    const task = Task.create({
      id: Bun.randomUUIDv7(),
      title: command.title,
      content: command.content
    });

    await this.repository.save(task);

    return { id: task.id };
  }
}
