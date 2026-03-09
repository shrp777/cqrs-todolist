import type { TaskStatus } from "@domain/types/TaskStatus";
import { Column, Entity, PrimaryColumn } from "typeorm";

@Entity({ name: "tasks" })
export class TaskORMEntity {
  @PrimaryColumn("varchar", { length: 36 })
  id!: string;

  @Column("varchar", { length: 255 })
  title!: string;

  @Column("text", { nullable: true })
  content!: string | null;

  @Column("varchar", { length: 20 })
  status!: TaskStatus;

  @Column("datetime")
  createdAt!: Date;

  @Column("datetime")
  updatedAt!: Date;

  @Column("datetime", { nullable: true })
  completedAt!: Date | null;
}
