import { TaskStatus } from "@domain/types/TaskStatus";

export class Task {
  constructor(
    public readonly id: string,
    public title: string,
    public content: string | null,
    public status: TaskStatus,
    public readonly createdAt: Date,
    public updatedAt: Date,
    public completedAt: Date | null
  ) {}

  static create(params: {
    id: string;
    title: string;
    content?: string | null;
    now?: Date;
  }): Task {
    const now = params.now ?? new Date();
    const title = params.title.trim();

    if (!title) {
      throw new Error("Task title is required.");
    }

    return new Task(
      params.id,
      title,
      params.content?.trim() || null,
      "TODO",
      now,
      now,
      null
    );
  }

  complete(now: Date = new Date()): void {
    if (this.status === "DONE") {
      throw new Error("Task is already completed.");
    }

    this.status = "DONE";
    this.completedAt = now;
    this.updatedAt = now;
  }

  rename(title: string, now: Date = new Date()): void {
    const sanitized = title.trim();
    if (!sanitized) {
      throw new Error("Task title is required.");
    }

    this.title = sanitized;
    this.updatedAt = now;
  }
}
