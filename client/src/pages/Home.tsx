import { useState, useRef, useEffect } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ChatMessage } from "@/components/ChatMessage";
import { TypingIndicator } from "@/components/TypingIndicator";
import { useSendMessage, useSessionId } from "@/hooks/use-chat";
import { Send, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";
import bgImage from "@assets/background_1768292751067.jpg";

interface Message {
  id: string;
  content: string;
  isUser: boolean;
  timestamp: string;
  links?: any;
  followUps?: string[];
}

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  
  const sessionId = useSessionId();
  const { mutate: sendMessage, isPending } = useSendMessage();

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      setTimeout(() => {
        const greeting: Message = {
          id: "init",
          content: "Hello! 👋 I'm your RH Peterson AI Agentic Assistant. I can help you with product information, installation guides, troubleshooting, and more. What can I help you with today?",
          isUser: false,
          timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
        };
        setMessages([greeting]);
      }, 500);
    }
  }, [messages.length]);

  // Auto scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isPending]);

  const handleSend = async (text: string) => {
    if (!text.trim() || !sessionId || isPending) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      content: text,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInput("");

    sendMessage(
      { message: text, sessionId },
      {
        onSuccess: (data) => {
          const botMsg: Message = {
            id: (Date.now() + 1).toString(),
            content: data.message,
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }),
            links: data.links,
            followUps: data.followUpQuestions
          };
          setMessages(prev => [...prev, botMsg]);
        },
        onError: () => {
          const errorMsg: Message = {
            id: (Date.now() + 1).toString(),
            content: "Sorry, I encountered an issue. Please try again.",
            isUser: false,
            timestamp: new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' })
          };
          setMessages(prev => [...prev, errorMsg]);
        }
      }
    );
  };

  const handleFollowUpClick = (question: string) => {
    handleSend(question);
  };

  return (
    <div className="h-screen flex flex-col relative font-sans text-foreground overflow-hidden">
      {/* Background with Overlay */}
      <div className="fixed inset-0 z-0">
        <img 
          src={bgImage} 
          alt="Background" 
          className="w-full h-full object-cover"
        />
        {/* Strong white overlay to ensure text readability matching the "light theme" request */}
        <div className="absolute inset-0 bg-white/92 backdrop-blur-[2px]" />
      </div>

      <Header />

      <main className="flex-1 w-full max-w-[1100px] mx-auto pt-24 px-6 z-10 flex flex-col overflow-hidden">
        {/* Chat Container */}
        <div className="flex-1 bg-white/50 backdrop-blur-sm border border-white/60 shadow-xl rounded-3xl overflow-hidden flex flex-col relative">
          
          {/* Messages Area */}
          <div 
            ref={scrollRef}
            className="flex-1 overflow-y-auto p-4 md:p-6 scrollbar-thin"
          >
            {messages.map((msg) => (
              <div key={msg.id}>
                <ChatMessage 
                  content={msg.content}
                  isUser={msg.isUser}
                  timestamp={msg.timestamp}
                  links={msg.links}
                />
                
                {/* Follow Up Questions (Only on last message if it's from bot) */}
                {msg === messages[messages.length - 1] && !msg.isUser && msg.followUps && msg.followUps.length > 0 && (
                  <div className="ml-12 mb-6 flex flex-col gap-2 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <span className="text-xs font-semibold text-neutral-800 uppercase tracking-wider ml-1">Suggested Questions</span>

                    <div className="flex flex-wrap gap-2">
                      {msg.followUps.map((q, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleFollowUpClick(q)}
                          className="text-sm bg-white border border-primary/20 hover:border-primary text-foreground px-4 py-2 rounded-full shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 text-left"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
            
            {isPending && <TypingIndicator />}
          </div>

          {/* Input Area */}
          <div className="p-4 bg-white border-t border-neutral-100">
            <div className="relative flex items-end gap-2 bg-neutral-50 border border-neutral-200 rounded-xl px-3 py-1.5 shadow-inner focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all duration-200">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend(input);
                  }
                }}
                disabled={isPending}
                placeholder="Ask about fireplaces, manuals, troubleshooting..."
                className="w-full bg-transparent border-none focus:ring-0 px-2 py-2 text-base placeholder:text-muted-foreground/70 min-h-[38px] max-h-[96px]"
                autoComplete="off"
              />
              
              <button
                onClick={() => handleSend(input)}
                disabled={!input.trim() || isPending}
                className={cn(
                  "p-2.5 rounded-lg flex-shrink-0 transition-all duration-200",
                  input.trim() && !isPending
                    ? "bg-gradient-to-r from-primary to-[#b88a5c] text-white shadow-lg shadow-primary/25 hover:shadow-xl hover:-translate-y-0.5 active:translate-y-0"
                    : "bg-neutral-200 text-neutral-400 cursor-not-allowed"
                )}
              >
                {isPending ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <ArrowUp className="w-5 h-5 stroke-[3]" />
                )}
              </button>
            </div>
          </div>
        </div>
      </main>
<div className="flex-shrink-0">
      <Footer />
      </div>
    </div>
  );
}
