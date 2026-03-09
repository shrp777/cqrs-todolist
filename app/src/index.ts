import { serve } from "bun";

import { appDataSource } from "@infrastructure/config/data-source";
import { app } from "@infrastructure/api/app";

async function bootstrap() {
  await appDataSource.initialize();
  const port = Number(process.env.PORT ?? 3000);
  const host = process.env.HOST ?? "http://localhost";

  serve({
    port,
    fetch: app.fetch
  });

  console.log(`App listening on ${host}:${port}`);
}

bootstrap().catch((err) => {
  console.error("Application bootstrap failed.", err);
  process.exit(1);
});
