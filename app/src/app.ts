import { Hono } from "hono";
import { homeRouter } from "@infrastructure/api/routes/home";
import { tasksRouter } from "@infrastructure/api/routes/tasks";
import { HTTPException } from "hono/http-exception";

export const app = new Hono();
app.route("/", homeRouter);
app.route("/tasks", tasksRouter);

app.notFound((c) => {
  return c.json({ success: false, error: "Not found" }, 404);
});

app.onError((err, c) => {
  if (err instanceof HTTPException) {
    return c.json(
      { success: false, err: err.message ?? "Internal Server Error" },
      err.status ?? 500
    );
  }

  return c.json({ success: false, error: "Internal Server Error" }, 500);
});
