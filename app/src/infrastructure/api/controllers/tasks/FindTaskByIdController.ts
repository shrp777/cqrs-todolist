import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { FindTaskByIdQuery } from "@application/queries/find-task-by-id/FindTaskByIdQuery";
import { IFindTaskByIdHandler } from "@application/queries/find-task-by-id/IFindTaskByIdHandler";

export class FindTaskByIdController {
  constructor(private readonly handler: IFindTaskByIdHandler) {}

  async handle(c: Context): Promise<Response> {
    const task = await this.handler.execute(
      new FindTaskByIdQuery(c.req.param("id")!)
    );

    if (!task) {
      throw new HTTPException(404, { message: "Task not found." });
    }

    return c.json({ success: true, data: task });
  }
}
