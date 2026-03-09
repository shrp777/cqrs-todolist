import { Context } from "hono";
import { FindTasksQuery } from "@application/queries/find-tasks/FindTasksQuery";
import { FindTasksHandler } from "@application/queries/find-tasks/FindTasksHandler";

export class FindTasksController {
  constructor(private readonly handler: FindTasksHandler) {}

  async handle(c: Context): Promise<Response> {
    const tasks = await this.handler.execute(new FindTasksQuery());

    return c.json(tasks);
  }
}
