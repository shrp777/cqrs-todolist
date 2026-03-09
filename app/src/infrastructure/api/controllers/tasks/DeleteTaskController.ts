import { Context } from "hono";
import { DeleteTaskCommand } from "@application/commands/delete-task/DeleteTaskCommand";
import { IDeleteTaskHandler } from "@application/commands/delete-task/IDeleteTaskHandler";

export class DeleteTaskController {
  constructor(private readonly handler: IDeleteTaskHandler) {}

  async handle(c: Context): Promise<Response> {
    await this.handler.execute(new DeleteTaskCommand(c.req.param("id")!));

    return c.body(null, 204);
  }
}
