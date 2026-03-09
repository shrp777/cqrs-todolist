import "reflect-metadata";
import { DataSource } from "typeorm";
import { TaskORMEntity } from "../persistence/typeorm/entities/TaskORMEntity";

const port = Number(process.env.DB_PORT ?? 3306);

export const appDataSource = new DataSource({
  type: "mariadb",
  host: process.env.DB_HOST ?? "localhost",
  port,
  username: process.env.DB_USER ?? "app",
  password: process.env.DB_PASSWORD ?? "app",
  database: process.env.DB_NAME ?? "cqrs_demo",
  entities: [TaskORMEntity],
  synchronize: true,
  logging: false
});
