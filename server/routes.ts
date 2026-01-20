
import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  const webhookUrl = 'https://n8n.estdev.cloud/webhook-test/rhpetersondemo';

  app.post(api.chat.sendMessage.path, async (req, res) => {
    try {
      const { message, sessionId } = api.chat.sendMessage.input.parse(req.body);

      const response = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'sendMessage',
          chatInput: message,
          sessionId: sessionId
        })
      });

      if (!response.ok) {
        throw new Error(`Upstream error: ${response.status}`);
      }

      const data = await response.json();
      
      // Normalize the response to match our schema
      const output = data.output || data.response || data.message || "I received your message.";
      
      res.json({
        message: output,
        links: data.links,
        followUpQuestions: data.followUpQuestions
      });

    } catch (err) {
      console.error('Chat error:', err);
      res.status(500).json({ message: 'Failed to process message' });
    }
  });

  return httpServer;
}
