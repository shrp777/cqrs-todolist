import { Context } from "hono";
import { ITaskService } from "@application/services/ITaskService";

export class DeleteTaskController {
  constructor(private readonly service: ITaskService) {}

  async handle(c: Context): Promise<Response> {
    await this.service.deleteTask(c.req.param("id")!);

    return c.body(null, 204);
  }
}
