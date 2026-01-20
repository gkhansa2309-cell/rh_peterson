import { useMutation } from "@tanstack/react-query";
import { api } from "@shared/routes";
import { ChatRequest, ChatResponse } from "@shared/schema";
import { useState, useEffect } from "react";

// Helper to manage session ID
export function useSessionId() {
  const [sessionId, setSessionId] = useState<string>("");

  useEffect(() => {
    let stored = sessionStorage.getItem("chatSessionId");
    if (!stored) {
      stored = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
      sessionStorage.setItem("chatSessionId", stored);
    }
    setSessionId(stored);
  }, []);

  return sessionId;
}

export function useSendMessage() {
  return useMutation({
    mutationFn: async (data: ChatRequest) => {
      // Validate input using the schema from routes
      const validatedInput = api.chat.sendMessage.input.parse(data);
      
      const res = await fetch(api.chat.sendMessage.path, {
        method: api.chat.sendMessage.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validatedInput),
      });

      if (!res.ok) {
        throw new Error("Failed to send message");
      }

      const json = await res.json();
      return api.chat.sendMessage.responses[200].parse(json);
    },
  });
}
