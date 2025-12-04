import { createTool } from "@voltagent/core";
import { z } from "zod";

export const billingPaymentTool = createTool({
  name: "billingPayment",
  description: "Provide payment instructions",
  parameters: z.object({
    method: z.string().optional(),
  }),
  execute: async ({ method }) => {
    if (method === "upi") {
      return { answer: "Open Billing → Pay → Choose UPI → Enter your UPI ID." };
    }
    return { answer: "You can pay using UPI, Card, NetBanking inside Billing → Payments." };
  }
});
