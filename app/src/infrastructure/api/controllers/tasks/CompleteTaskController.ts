import { Context } from "hono";
import { CompleteTaskCommand } from "@application/commands/complete-task/CompleteTaskCommand";
import { ICompleteTaskHandler } from "@application/commands/complete-task/ICompleteTaskHandler";

export class CompleteTaskController {
  constructor(private readonly handler: ICompleteTaskHandler) {}

  async handle(c: Context): Promise<Response> {
    await this.handler.execute(new CompleteTaskCommand(c.req.param("id")!));

    return c.body(null, 204);
  }
}
