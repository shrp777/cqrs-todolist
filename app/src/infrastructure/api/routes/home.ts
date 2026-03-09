import { Context, Hono } from "hono";

export const homeRouter = new Hono();

homeRouter.get("/", (c: Context) => {
  return c.json(
    {
      success: true,
      message: process.env.API_NAME,
      version: process.env.API_VERSION
    },
    200
  );
});

homeRouter.get("/health", (c: Context) => {
  return c.json(
    {
      success: true,
      message: process.env.API_NAME,
      version: process.env.API_VERSION,
      status: "healthy",
      timestamp: new Date(),
      environment: process.env.NODE_ENV,
      uptime: Math.floor(process.uptime()) + "s"
    },
    200
  );
});
