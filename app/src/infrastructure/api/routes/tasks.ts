import { Hono } from "hono";
import { container } from "@infrastructure/config/container";

const {
  createTaskController,
  completeTaskController,
  deleteTaskController,
  findTaskByIdController,
  findTasksController
} = container;

export const tasksRouter = new Hono();

tasksRouter.post("/", (c) => createTaskController.handle(c));
tasksRouter.get("/", (c) => findTasksController.handle(c));
tasksRouter.get("/:id", (c) => findTaskByIdController.handle(c));
tasksRouter.patch("/:id/complete", (c) => completeTaskController.handle(c));
tasksRouter.delete("/:id", (c) => deleteTaskController.handle(c));
