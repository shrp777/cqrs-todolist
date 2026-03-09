import { Context } from "hono";
import { FindTasksQuery } from "@application/queries/find-tasks/FindTasksQuery";
import { IFindTasksHandler } from "@application/queries/find-tasks/IFindTasksHandler";

export class FindTasksController {
  constructor(private readonly handler: IFindTasksHandler) {}

  async handle(c: Context): Promise<Response> {
    const tasks = await this.handler.execute(new FindTasksQuery());

    return c.json({ success: true, data: tasks });
  }
}
