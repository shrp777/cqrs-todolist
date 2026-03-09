import type { Repository } from "typeorm";
import { Task } from "@domain/entities/Task";
import type { TaskRepository } from "@domain/repositories/TaskRepository";
import { TaskORMEntity } from "@infrastructure/persistence/typeorm/entities/TaskORMEntity";

export class TypeORMTaskRepository implements TaskRepository {
  constructor(private readonly repository: Repository<TaskORMEntity>) {}

  async save(task: Task): Promise<void> {
    const ormEntity = this.repository.create({
      id: task.id,
      title: task.title,
      content: task.content,
      status: task.status,
      createdAt: task.createdAt,
      updatedAt: task.updatedAt,
      completedAt: task.completedAt
    });

    await this.repository.save(ormEntity);
  }

  async findById(id: string): Promise<Task | null> {
    const entity = await this.repository.findOneBy({ id });

    if (!entity) {
      return null;
    }

    return new Task(
      entity.id,
      entity.title,
      entity.content,
      entity.status,
      entity.createdAt,
      entity.updatedAt,
      entity.completedAt
    );
  }

  async findAll(): Promise<Task[]> {
    const entities = await this.repository.find({
      order: { createdAt: "DESC" }
    });

    return entities.map(
      (entity) =>
        new Task(
          entity.id,
          entity.title,
          entity.content,
          entity.status,
          entity.createdAt,
          entity.updatedAt,
          entity.completedAt
        )
    );
  }

  async delete(id: string): Promise<void> {
    await this.repository.delete({ id });
  }
}
