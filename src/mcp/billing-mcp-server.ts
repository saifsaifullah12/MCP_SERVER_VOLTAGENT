import { MCPServer } from "@voltagent/mcp-server";
import { billingKbTool } from "../tools/billingTool.js";
import { kbSearchTool } from "../tools/kbSearchTool.js";
import { ticketTool } from "../tools/ticketTool.js";
import { ocrTool } from "../tools/ocrTool.js";
import { billingPaymentTool } from "../tools/billingPaymentTool.js";
import { billingRefundTool } from "../tools/billingRefundTool.js";
import { billingInvoiceTool } from "../tools/billingInvoiceTool.js";
import { subscriptionStatusTool } from "../tools/subscriptionStatusTool.js";

export const mcpServer = new MCPServer({
  name: "voltagent-example",
  version: "0.1.0",
  description: "VoltAgent MCP stdio example",
  tools: {
    billingKbTool,
    kbSearchTool,
    ticketTool,
    ocrTool,
    billingPaymentTool,
    billingRefundTool,
    billingInvoiceTool,
    subscriptionStatusTool,
 }
});