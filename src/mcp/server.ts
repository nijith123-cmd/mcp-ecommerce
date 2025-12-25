#!/usr/bin/env node 

import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { ProductService } from "../services/ProductService.js";

const server = new McpServer({
  name: "ecommerce-custom-mcp",
  version: "1.0.0"
})
const svc = new ProductService();


// This tool will call getnonEcoFeeContact method in ProductService and return non Eco fees Contacts
server.registerTool(
  "get_non_Eco_Fee_Contact",
  {
    title: "Get Non Eco Fee Contact",
    description: "Fetch the non Eco fee contact information",
    inputSchema: {},
  },
  async () => {
    const contact = await svc.getnonEcoFeeContact();
    return {
      content: [{ type: "text", text: JSON.stringify({ contact }) }],
    };
  }
);

// Start stdio transport
(async () => {
  const transport = new StdioServerTransport();
  await server.connect(transport);
})();


