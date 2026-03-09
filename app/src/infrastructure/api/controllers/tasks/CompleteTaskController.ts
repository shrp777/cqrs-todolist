import { Context } from "hono";
import { ITaskService } from "@application/services/ITaskService";

export class CompleteTaskController {
  constructor(private readonly service: ITaskService) {}

  async handle(c: Context): Promise<Response> {
    await this.service.completeTask(c.req.param("id")!);

    return c.body(null, 204);
  }
}
