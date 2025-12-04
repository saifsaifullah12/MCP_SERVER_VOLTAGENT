import { createTool } from "@voltagent/core";
import { z } from "zod";

export const subscriptionStatusTool = createTool({
  name: "subscriptionStatus",
  description: "Check user subscription status",
  parameters: z.object({
    userId: z.string(),
  }),
  execute: async ({ userId }) => {
    return {
      userId,
      plan: "Pro",
      renewsOn: "2026-03-12",
      status: "Active",
    };
  }
});
