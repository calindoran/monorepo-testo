import { startServer } from "./server.js";

startServer().catch((error: unknown) => {
  console.error("Failed to start API server", error);
  process.exit(1);
});
