import { VoltAgent } from "@voltagent/core";
import { honoServer } from "@voltagent/server-hono";
import { mcpServer } from "./mcp/billing-mcp-server.js";
import { createPinoLogger } from "@voltagent/logger";

const logger = createPinoLogger({
  name: "my-agent-server",
  level: "info",
});

export const voltAgent = new VoltAgent({
mcpServers: {
    mcpServer,
  },
  server: honoServer({ port: 3141 }),
  logger
});