import { appDataSource } from "@infrastructure/config/data-source";
import { TaskORMEntity } from "@infrastructure/persistence/typeorm/entities/TaskORMEntity";
import { TypeORMTaskCommandRepository } from "@infrastructure/persistence/typeorm/repositories/TypeORMTaskCommandRepository";
import { TypeORMTaskQueryRepository } from "@infrastructure/persistence/typeorm/repositories/TypeORMTaskQueryRepository";
import { CreateTaskHandler } from "@application/commands/create-task/CreateTaskHandler";
import { CompleteTaskHandler } from "@application/commands/complete-task/CompleteTaskHandler";
import { DeleteTaskHandler } from "@application/commands/delete-task/DeleteTaskHandler";
import { FindTaskByIdHandler } from "@application/queries/find-task-by-id/FindTaskByIdHandler";
import { FindTasksHandler } from "@application/queries/find-tasks/FindTasksHandler";

const taskRepository = appDataSource.getRepository(TaskORMEntity);
const commandRepository = new TypeORMTaskCommandRepository(taskRepository);
const queryRepository = new TypeORMTaskQueryRepository(taskRepository);

export const container = {
  createTaskHandler: new CreateTaskHandler(commandRepository),
  completeTaskHandler: new CompleteTaskHandler(commandRepository),
  deleteTaskHandler: new DeleteTaskHandler(commandRepository),
  findTaskByIdHandler: new FindTaskByIdHandler(queryRepository),
  findTasksHandler: new FindTasksHandler(queryRepository)
};
