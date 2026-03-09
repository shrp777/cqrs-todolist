import { appDataSource } from "@infrastructure/config/data-source";
import { TaskORMEntity } from "@infrastructure/persistence/typeorm/entities/TaskORMEntity";
import { TypeORMTaskRepository } from "@infrastructure/persistence/typeorm/repositories/TypeORMTaskRepository";
import { TaskService } from "@application/services/TaskService";
import { CreateTaskController } from "@infrastructure/api/controllers/tasks/CreateTaskController";
import { CompleteTaskController } from "@infrastructure/api/controllers/tasks/CompleteTaskController";
import { DeleteTaskController } from "@infrastructure/api/controllers/tasks/DeleteTaskController";
import { FindTaskByIdController } from "@infrastructure/api/controllers/tasks/FindTaskByIdController";
import { FindTasksController } from "@infrastructure/api/controllers/tasks/FindTasksController";

const taskRepository = new TypeORMTaskRepository(
  appDataSource.getRepository(TaskORMEntity)
);

const taskService = new TaskService(taskRepository);

export const container = {
  createTaskController: new CreateTaskController(taskService),
  completeTaskController: new CompleteTaskController(taskService),
  deleteTaskController: new DeleteTaskController(taskService),
  findTaskByIdController: new FindTaskByIdController(taskService),
  findTasksController: new FindTasksController(taskService)
};
