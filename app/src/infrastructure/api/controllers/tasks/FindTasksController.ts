import { Context } from "hono";
import { ITaskService } from "@application/services/ITaskService";

export class FindTasksController {
  constructor(private readonly service: ITaskService) {}

  async handle(c: Context): Promise<Response> {
    const tasks = await this.service.findTasks();

    return c.json({ success: true, data: tasks });
  }
}
