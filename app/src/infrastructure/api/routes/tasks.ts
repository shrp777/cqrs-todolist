import { Hono } from "hono";
import { z } from "zod";
import { CreateTaskCommand } from "@application/commands/create-task/CreateTaskCommand";
import { CompleteTaskCommand } from "@application/commands/complete-task/CompleteTaskCommand";
import { DeleteTaskCommand } from "@application/commands/delete-task/DeleteTaskCommand";
import { FindTaskByIdQuery } from "@application/queries/find-task-by-id/FindTaskByIdQuery";
import { FindTasksQuery } from "@application/queries/find-tasks/FindTasksQuery";
import { HTTPException } from "hono/http-exception";
import { container } from "@infrastructure/config/container";

const createTaskSchema = z.object({
  title: z.string().min(1),
  content: z.string().optional()
});

export const tasksRouter = new Hono();

const {
  createTaskHandler,
  completeTaskHandler,
  deleteTaskHandler,
  findTaskByIdHandler,
  findTasksHandler
} = container;

tasksRouter.post("/", async (c) => {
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

tasksRouter.patch("/:id/complete", async (c) => {
  await completeTaskHandler.execute(new CompleteTaskCommand(c.req.param("id")));

  return c.body(null, 204);
});

tasksRouter.delete("/:id", async (c) => {
  await deleteTaskHandler.execute(new DeleteTaskCommand(c.req.param("id")));

  return c.body(null, 204);
});

tasksRouter.get("/:id", async (c) => {
  const task = await findTaskByIdHandler.execute(
    new FindTaskByIdQuery(c.req.param("id"))
  );

  if (!task) {
    throw new HTTPException(404, { message: "Task not found." });
  }

  return c.json(task);
});

tasksRouter.get("/", async (c) => {
  const tasks = await findTasksHandler.execute(new FindTasksQuery());
  return c.json(tasks);
});
