import { GoogleGenAI } from "@google/genai";
import { motion, AnimatePresence } from "motion/react";
import { Sparkles, Send, Bot, User, Loader2, Laptop, Gamepad2, Cpu, Monitor } from "lucide-react";
import { Button } from "@/src/components/ui/Button";
import { Card } from "@/src/components/ui/Card";
import * as React from "react";
import { cn } from "@/src/lib/utils";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

interface Message {
  role: "user" | "bot";
  content: string;
  recommendations?: any[];
}

export function AIRecommendation() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      role: "bot",
      content: "Hi! I'm Rohan's Tech Assistant. Tell me what you're looking for (e.g., 'I need a laptop for video editing' or 'Best gaming PC for 4K gaming') and I'll recommend the perfect device from our Pune inventory.",
    },
  ]);
  const [input, setInput] = React.useState("");
  const [isLoading, setIsLoading] = React.useState(false);
  const scrollRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: `The user is looking for a tech rental. Based on their request: "${userMessage}", suggest 2-3 specific devices from our inventory (Laptops like MacBook Pro M3 Max, Dell XPS 15, ThinkPad X1; Gaming PCs like Alienware Aurora, Razer Blade; Workstations like Mac Studio, ThinkStation; or Accessories like MX Master 3S, Sony XM5, ROG Monitors) and explain why. Keep the tone professional and helpful. Format the response as a friendly message.`,
      });

      const botContent = response.text || "I'm sorry, I couldn't process that request. Could you try rephrasing it?";
      setMessages((prev) => [...prev, { role: "bot", content: botContent }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages((prev) => [...prev, { role: "bot", content: "Oops! Something went wrong. Please try again later." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="flex flex-col h-[600px] max-w-2xl mx-auto overflow-hidden shadow-2xl border-none">
      <div className="bg-black dark:bg-white p-6 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <div className="text-white dark:text-black">
            <h3 className="font-display font-bold text-lg">AI Tech Advisor</h3>
            <p className="text-[10px] uppercase tracking-widest font-bold opacity-60">Powered by Gemini</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-[10px] font-bold text-white dark:text-black uppercase tracking-widest">Online</span>
        </div>
      </div>

      <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6 bg-zinc-50 dark:bg-zinc-900/50">
        <AnimatePresence initial={false}>
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              className={cn(
                "flex items-start space-x-4 max-w-[85%]",
                msg.role === "user" ? "ml-auto flex-row-reverse space-x-reverse" : ""
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0",
                msg.role === "user" ? "bg-blue-600 text-white" : "bg-black text-white dark:bg-white dark:text-black"
              )}>
                {msg.role === "user" ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
              </div>
              <div className={cn(
                "p-4 rounded-2xl text-sm leading-relaxed shadow-sm",
                msg.role === "user" 
                  ? "bg-blue-600 text-white rounded-tr-none" 
                  : "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-white rounded-tl-none"
              )}>
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
        {isLoading && (
          <div className="flex items-center space-x-4">
            <div className="w-8 h-8 rounded-lg bg-black text-white dark:bg-white dark:text-black flex items-center justify-center">
              <Loader2 className="w-5 h-5 animate-spin" />
            </div>
            <div className="bg-white dark:bg-zinc-800 p-4 rounded-2xl rounded-tl-none shadow-sm">
              <div className="flex space-x-1">
                <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-zinc-400 rounded-full animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-6 bg-white dark:bg-zinc-900 border-t border-zinc-100 dark:border-zinc-800">
        <div className="flex items-center space-x-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Describe your needs..."
            className="flex-grow bg-zinc-50 dark:bg-zinc-800 border-none rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <Button
            size="icon"
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className="rounded-xl w-12 h-12"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {["Video Editing", "4K Gaming", "Office Work", "3D Design"].map((tag) => (
            <button
              key={tag}
              onClick={() => setInput(`I need a device for ${tag}`)}
              className="text-[10px] font-bold uppercase tracking-widest text-zinc-500 hover:text-blue-600 transition-colors"
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>
    </Card>
  );
}
