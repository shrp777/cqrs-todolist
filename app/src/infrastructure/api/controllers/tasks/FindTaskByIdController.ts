import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { ITaskService } from "@application/services/ITaskService";

export class FindTaskByIdController {
  constructor(private readonly service: ITaskService) {}

  async handle(c: Context): Promise<Response> {
    const task = await this.service.findTaskById(c.req.param("id")!);

    if (!task) {
      throw new HTTPException(404, { message: "Task not found." });
    }

    return c.json({ success: true, data: task });
  }
}
