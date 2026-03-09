import type { Repository } from "typeorm";
import type {
  TaskQueryRepository,
  TaskView
} from "@domain/repositories/TaskQueryRepository";
import { TaskORMEntity } from "@infrastructure/persistence/typeorm/entities/TaskORMEntity";

export class TypeORMTaskQueryRepository implements TaskQueryRepository {
  constructor(private readonly repository: Repository<TaskORMEntity>) {}

  async findById(id: string): Promise<TaskView | null> {
    const entity = await this.repository.findOneBy({ id });
    return entity ? this.toView(entity) : null;
  }

  async findAll(): Promise<TaskView[]> {
    const entities = await this.repository.find({
      order: { createdAt: "DESC" }
    });

    return entities.map((entity) => this.toView(entity));
  }

  private toView(entity: TaskORMEntity): TaskView {
    return {
      id: entity.id,
      title: entity.title,
      content: entity.content,
      status: entity.status,
      createdAt: entity.createdAt.toISOString(),
      updatedAt: entity.updatedAt.toISOString(),
      completedAt: entity.completedAt ? entity.completedAt.toISOString() : null
    };
  }
}
