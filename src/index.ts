import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { z } from "zod";

const app = new Hono();

const uploadSchema = z.object({
  file: z.instanceof(File),
});

app.post("/cv/upload", zValidator("form", uploadSchema), async (c) => {
  const { file } = c.req.valid("form");
  console.log("File uploaded:", file.name);
  return c.json({ success: true, filename: file.name });
});

serve({ fetch: app.fetch, port: 3210 });
console.log("Server running on http://localhost:3210");
