import { Hono } from "hono";
import { homeRouter } from "@infrastructure/api/routes/home";
import { tasksRouter } from "@infrastructure/api/routes/tasks";
import { HTTPException } from "hono/http-exception";

export const app = new Hono();

app.route("/", homeRouter);
app.route("/tasks", tasksRouter);

app.notFound((c) => {
  return c.json({ success: false, error: "Not Found" }, 404);
});

app.onError((err, c) => {
  if (err instanceof HTTPException) {
    return c.json(
      { success: false, error: err.message ?? "Internal Server Error" },
      err.status ?? 500
    );
  }

  if (err instanceof Error) {
    if (err.message === "Task not found.") {
      return c.json({ success: false, error: "Not found" }, 404);
    }
  }

  return c.json({ success: false, error: "Internal Server Error" }, 500);
});
