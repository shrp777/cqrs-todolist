import { Context } from "hono";
import { CompleteTaskCommand } from "@application/commands/complete-task/CompleteTaskCommand";
import { CompleteTaskHandler } from "@application/commands/complete-task/CompleteTaskHandler";

export class CompleteTaskController {
  constructor(private readonly handler: CompleteTaskHandler) {}

  async handle(c: Context): Promise<Response> {
    await this.handler.execute(new CompleteTaskCommand(c.req.param("id")!));

    return c.body(null, 204);
  }
}
