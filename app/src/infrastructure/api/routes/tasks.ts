import { Hono } from "hono";
import { z } from "zod";
import { CreateTaskCommand } from "@application/commands/create-task/CreateTaskCommand";
import { CompleteTaskCommand } from "@application/commands/complete-task/CompleteTaskCommand";
import { DeleteTaskCommand } from "@application/commands/delete-task/DeleteTaskCommand";
import { GetTaskByIdQuery } from "@application/queries/get-task-by-id/GetTaskByIdHandlerQuery";
import { GetTasksQuery } from "@application/queries/get-tasks/GetTasksQuery";
import { HTTPException } from "hono/http-exception";
import { CreateTaskHandler } from "@application/commands/create-task/CreateTaskHandler";
import { CompleteTaskHandler } from "@application/commands/complete-task/CompleteTaskHandler";
import { DeleteTaskHandler } from "@application/commands/delete-task/DeleteTaskHandler";
import { GetTaskByIdHandler } from "@application/queries/get-task-by-id/GetTaskByIdHandler";
import { GetTasksHandler } from "@application/queries/get-tasks/GetTasksHandler";
import { appDataSource } from "@infrastructure/config/data-source";
import { TaskORMEntity } from "@infrastructure/persistence/typeorm/entities/TaskORMEntity";
import { TypeORMTaskCommandRepository } from "@infrastructure/persistence/typeorm/repositories/TypeORMTaskCommandRepository";
import { TypeORMTaskQueryRepository } from "@infrastructure/persistence/typeorm/repositories/TypeORMTaskQueryRepository";

const createTaskSchema = z.object({
  title: z.string().min(1),
  content: z.string().optional()
});

export const tasksRouter = new Hono();

const taskRepository = appDataSource.getRepository(TaskORMEntity);
const commandRepository = new TypeORMTaskCommandRepository(taskRepository);
const queryRepository = new TypeORMTaskQueryRepository(taskRepository);

const createTaskHandler = new CreateTaskHandler(commandRepository);
const completeTaskHandler = new CompleteTaskHandler(commandRepository);
const deleteTaskHandler = new DeleteTaskHandler(commandRepository);
const getTaskByIdHandler = new GetTaskByIdHandler(queryRepository);
const listTasksHandler = new GetTasksHandler(queryRepository);

tasksRouter.post("/tasks", async (c) => {
  const body = await c.req.json();
  const parsed = createTaskSchema.safeParse(body);

  if (!parsed.success) {
    throw new HTTPException(400, { message: "Invalid request body." });
  }

  const result = await createTaskHandler.execute(
    new CreateTaskCommand(parsed.data.title, parsed.data.content)
  );

  return c.json(result, 201);
});

tasksRouter.patch("/tasks/:id/complete", async (c) => {
  await completeTaskHandler.execute(new CompleteTaskCommand(c.req.param("id")));

  return c.body(null, 204);
});

tasksRouter.delete("/tasks/:id", async (c) => {
  await deleteTaskHandler.execute(new DeleteTaskCommand(c.req.param("id")));

  return c.body(null, 204);
});

tasksRouter.get("/tasks/:id", async (c) => {
  const task = await getTaskByIdHandler.execute(
    new GetTaskByIdQuery(c.req.param("id"))
  );

  if (!task) {
    throw new HTTPException(404, { message: "Task not found." });
  }

  return c.json(task);
});

tasksRouter.get("/tasks", async (c) => {
  const tasks = await listTasksHandler.execute(new GetTasksQuery());
  return c.json(tasks);
});
