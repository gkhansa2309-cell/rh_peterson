
import { pgTable, text, serial, timestamp, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users);

export type User = typeof users.$inferSelect;
export type InsertUser = z.infer<typeof insertUserSchema>;

// Chat related types
export const chatRequestSchema = z.object({
  message: z.string(),
  sessionId: z.string(),
});

export const sourceLinkSchema = z.object({
  type: z.enum(['salesforce', 'pdf']),
  url: z.string(),
  label: z.string(),
  caseNumber: z.string().optional(),
  filename: z.string().optional(),
  page: z.string().optional(),
});

export const chatResponseSchema = z.object({
  message: z.string(),
  links: z.record(z.any()).optional(), // Flexible to match n8n output
  followUpQuestions: z.array(z.string()).optional(),
});

export type ChatRequest = z.infer<typeof chatRequestSchema>;
export type ChatResponse = z.infer<typeof chatResponseSchema>;
