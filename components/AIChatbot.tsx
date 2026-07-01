"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { site } from "@/lib/data";

type Message = { role: "user" | "bot"; text: string };

const quickReplies = [
  "What services do you offer?",
  "How much does a strategy call cost?",
  "Do you work with startups?",
];

function generateReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes("price") || q.includes("cost") || q.includes("budget")) {
    return "Strategy calls are complimentary. Retainers are scoped after a discovery audit based on your goals and stage — happy to share ranges on the call.";
  }
  if (q.includes("service")) {
    return "Aakash offers AI-driven growth strategy, performance marketing, marketing automation, brand positioning, CRO, and fractional CMO engagements. Which one fits your goal?";
  }
  if (q.includes("startup") || q.includes("early")) {
    return "Yes — early-stage brands typically start with a growth audit and positioning sprint before moving into a full retainer.";
  }
  if (q.includes("call") || q.includes("book") || q.includes("meeting")) {
    return `You can book a strategy call directly here: ${site.calendly}`;
  }
  return "Thanks for the message! For a detailed answer, book a free strategy call or email " + site.email + " — Aakash typically replies within one business day.";
}

export default function AIChatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", text: "Hi, I'm Aakash's AI assistant. Ask me about services, pricing, or booking a call." },
  ]);
  const [input, setInput] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, open]);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { role: "user", text }]);
    setInput("");
    setTimeout(() => {
      setMessages((m) => [...m, { role: "bot", text: generateReply(text) }]);
    }, 500);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-20 right-0 w-[92vw] max-w-sm h-[28rem] glass-strong rounded-3xl shadow-glass flex flex-col overflow-hidden"
          >
            <div className="bg-brand-gradient px-5 py-4 flex items-center gap-3">
              <span className="w-9 h-9 rounded-full bg-white/20 flex items-center justify-center">
                <Sparkles size={16} className="text-white" />
              </span>
              <div>
                <p className="text-white font-semibold text-sm">Growth Assistant</p>
                <p className="text-white/70 text-xs">Usually replies instantly</p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`max-w-[80%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                    m.role === "user"
                      ? "ml-auto bg-brand-gradient text-white rounded-br-sm"
                      : "bg-white/70 dark:bg-white/10 rounded-bl-sm"
                  }`}
                >
                  {m.text}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {messages.length < 3 && (
              <div className="px-4 pb-2 flex flex-wrap gap-2">
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    onClick={() => send(q)}
                    className="text-xs px-3 py-1.5 rounded-full border border-brand-ink/15 dark:border-white/15 hover:bg-brand-blue/10"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="p-3 border-t border-brand-ink/10 dark:border-white/10 flex items-center gap-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                aria-label="Chat message"
                className="flex-1 rounded-full bg-white/70 dark:bg-white/10 px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-brand-blue"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="w-10 h-10 rounded-full bg-brand-gradient flex items-center justify-center text-white shrink-0"
              >
                <Send size={16} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.4 }}
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI chat assistant"
        className="w-14 h-14 rounded-full bg-brand-gradient shadow-glow flex items-center justify-center text-white hover:scale-110 transition-transform"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </motion.button>
    </div>
  );
}
