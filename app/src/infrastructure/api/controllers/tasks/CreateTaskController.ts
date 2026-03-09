import { Context } from "hono";
import { HTTPException } from "hono/http-exception";
import { z } from "zod";
import { ITaskService } from "@application/services/ITaskService";

const schema = z.object({
  title: z.string().min(1),
  content: z.string().optional()
});

export class CreateTaskController {
  constructor(private readonly service: ITaskService) {}

  async handle(c: Context): Promise<Response> {
    const body = await c.req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      throw new HTTPException(400, { message: "Invalid request body." });
    }

    const result = await this.service.createTask(
      parsed.data.title,
      parsed.data.content
    );

    return c.json({ success: true, data: result }, 201);
  }
}
