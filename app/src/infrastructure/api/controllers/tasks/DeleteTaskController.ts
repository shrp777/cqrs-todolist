import { Context } from "hono";
import { DeleteTaskCommand } from "@application/commands/delete-task/DeleteTaskCommand";
import { DeleteTaskHandler } from "@application/commands/delete-task/DeleteTaskHandler";

export class DeleteTaskController {
  constructor(private readonly handler: DeleteTaskHandler) {}

  async handle(c: Context): Promise<Response> {
    await this.handler.execute(new DeleteTaskCommand(c.req.param("id")));

    return c.body(null, 204);
  }
}
