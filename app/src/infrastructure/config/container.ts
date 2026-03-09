import { appDataSource } from "@infrastructure/config/data-source";
import { TaskORMEntity } from "@infrastructure/persistence/typeorm/entities/TaskORMEntity";
import { TypeORMTaskCommandRepository } from "@infrastructure/persistence/typeorm/repositories/TypeORMTaskCommandRepository";
import { TypeORMTaskQueryRepository } from "@infrastructure/persistence/typeorm/repositories/TypeORMTaskQueryRepository";
import { CreateTaskHandler } from "@application/commands/create-task/CreateTaskHandler";
import { CompleteTaskHandler } from "@application/commands/complete-task/CompleteTaskHandler";
import { DeleteTaskHandler } from "@application/commands/delete-task/DeleteTaskHandler";
import { FindTaskByIdHandler } from "@application/queries/find-task-by-id/FindTaskByIdHandler";
import { FindTasksHandler } from "@application/queries/find-tasks/FindTasksHandler";
import { CreateTaskController } from "@infrastructure/api/controllers/tasks/CreateTaskController";
import { CompleteTaskController } from "@infrastructure/api/controllers/tasks/CompleteTaskController";
import { DeleteTaskController } from "@infrastructure/api/controllers/tasks/DeleteTaskController";
import { FindTaskByIdController } from "@infrastructure/api/controllers/tasks/FindTaskByIdController";
import { FindTasksController } from "@infrastructure/api/controllers/tasks/FindTasksController";

const taskRepository = appDataSource.getRepository(TaskORMEntity);
const commandRepository = new TypeORMTaskCommandRepository(taskRepository);
const queryRepository = new TypeORMTaskQueryRepository(taskRepository);

const createTaskHandler = new CreateTaskHandler(commandRepository);
const completeTaskHandler = new CompleteTaskHandler(commandRepository);
const deleteTaskHandler = new DeleteTaskHandler(commandRepository);
const findTaskByIdHandler = new FindTaskByIdHandler(queryRepository);
const findTasksHandler = new FindTasksHandler(queryRepository);

export const container = {
  createTaskController: new CreateTaskController(createTaskHandler),
  completeTaskController: new CompleteTaskController(completeTaskHandler),
  deleteTaskController: new DeleteTaskController(deleteTaskHandler),
  findTaskByIdController: new FindTaskByIdController(findTaskByIdHandler),
  findTasksController: new FindTasksController(findTasksHandler)
};
