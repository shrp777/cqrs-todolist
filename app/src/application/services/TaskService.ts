import type { TaskRepository } from "@domain/repositories/TaskRepository";
import type { TaskView } from "@domain/repositories/TaskView";
import type { Task } from "@domain/entities/Task";
import { Task as TaskEntity } from "@domain/entities/Task";
import { ITaskService } from "@application/services/ITaskService";

export class TaskService implements ITaskService {
  constructor(private readonly repository: TaskRepository) {}

  async createTask(title: string, content?: string): Promise<{ id: string }> {
    const task = TaskEntity.create({
      id: Bun.randomUUIDv7(),
      title,
      content
    });

    await this.repository.save(task);

    return { id: task.id };
  }

  async completeTask(id: string): Promise<void> {
    const task = await this.repository.findById(id);

    if (!task) {
      throw new Error("Task not found.");
    }

    task.complete();
    await this.repository.save(task);
  }

  async deleteTask(id: string): Promise<void> {
    const task = await this.repository.findById(id);

    if (!task) {
      throw new Error("Task not found.");
    }

    await this.repository.delete(id);
  }

  async findTaskById(id: string): Promise<TaskView | null> {
    const task = await this.repository.findById(id);
    return task ? this.toView(task) : null;
  }

  async findTasks(): Promise<TaskView[]> {
    const tasks = await this.repository.findAll();
    return tasks.map((task) => this.toView(task));
  }

  private toView(task: Task): TaskView {
    return {
      id: task.id,
      title: task.title,
      content: task.content,
      status: task.status,
      createdAt: task.createdAt.toISOString(),
      updatedAt: task.updatedAt.toISOString(),
      completedAt: task.completedAt ? task.completedAt.toISOString() : null
    };
  }
}
