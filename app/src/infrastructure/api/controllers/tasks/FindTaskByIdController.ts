import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { FindTaskByIdQuery } from "@application/queries/find-task-by-id/FindTaskByIdQuery";
import { FindTaskByIdHandler } from "@application/queries/find-task-by-id/FindTaskByIdHandler";

export class FindTaskByIdController {
  constructor(private readonly handler: FindTaskByIdHandler) {}

  async handle(c: Context): Promise<Response> {
    const task = await this.handler.execute(
      new FindTaskByIdQuery(c.req.param("id"))
    );

    if (!task) {
      throw new HTTPException(404, { message: "Task not found." });
    }

    return c.json(task);
  }
}
