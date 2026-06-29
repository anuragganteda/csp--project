import { useState, useEffect, useRef } from "react";
import { getChatResponse } from "@/lib/api/chat.functions";
import { MessageSquare, X, Send, Sparkles, Loader2 } from "lucide-react";

export function Chatbox() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<Array<{ role: string; text: string }>>([]);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Initialize with a welcome message
  useEffect(() => {
    if (messages.length === 0) {
      setMessages([
        {
          role: "assistant",
          text: "Namaste! 🙏 I'm your KalaKart guide. Ask me about our authentic Indian crafts, local artisans, or search for products!",
        },
      ]);
    }
  }, [messages.length]);

  // Auto-scroll to the bottom of the message log
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (open) {
      scrollToBottom();
    }
  }, [messages, loading, open]);

  const send = async (textToSend?: string) => {
    const queryText = (textToSend ?? input).trim();
    if (!queryText) return;

    setMessages((m) => [...m, { role: "user", text: queryText }]);
    if (!textToSend) setInput("");
    setLoading(true);

    try {
      const res = await getChatResponse({ data: { message: queryText } });
      setMessages((m) => [...m, { role: "assistant", text: res.reply }]);
    } catch (e) {
      const errMsg = e instanceof Error ? e.message : String(e);
      setMessages((m) => [
        ...m,
        {
          role: "assistant",
          text: `Sorry, I encountered an issue. Let me know what you'd like to find and I'll search our database! (Error: ${errMsg})`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  // Quick action pills for common user queries
  const quickActions = [
    { label: "🏺 Pottery", prompt: "Show me handcrafted pottery" },
    { label: "🧵 Handloom", prompt: "What handloom sarees do you have?" },
    { label: "🎁 Gift Ideas", prompt: "Suggest some gift ideas under 1000" },
    { label: "ℹ️ About", prompt: "Tell me about KalaKart and the artisans" },
  ];

  // Helper to render formatting: **bold** and [label](url) and bullet points
  const formatMessageText = (text: string) => {
    return text.split("\n").map((line, lineIdx) => {
      const isBullet = line.startsWith("• ") || line.startsWith("* ") || line.startsWith("- ");
      const cleanLine = isBullet ? line.substring(2) : line;

      const parts = [];
      const regex = /(\*\*.*?\*\*|\[.*?\]\(.*?\))/g;
      let match;
      let cursor = 0;

      const matches = [];
      while ((match = regex.exec(cleanLine)) !== null) {
        matches.push({
          index: match.index,
          text: match[0],
        });
      }

      const elements = matches.map((m, idx) => {
        const before = cleanLine.substring(cursor, m.index);
        const beforeEl = before ? <span key={`txt-${lineIdx}-${idx}`}>{before}</span> : null;
        cursor = m.index + m.text.length;

        if (m.text.startsWith("**") && m.text.endsWith("**")) {
          const boldText = m.text.slice(2, -2);
          return (
            <span key={`bold-${lineIdx}-${idx}`}>
              {beforeEl}
              <strong className="font-semibold text-foreground">{boldText}</strong>
            </span>
          );
        } else if (m.text.startsWith("[") && m.text.includes("](")) {
          const label = m.text.slice(1, m.text.indexOf("]"));
          const url = m.text.slice(m.text.indexOf("](") + 2, -1);
          return (
            <span key={`link-${lineIdx}-${idx}`}>
              {beforeEl}
              <a
                href={url}
                className="text-terracotta font-semibold hover:underline hover:text-terracotta/80 transition-colors inline-block"
              >
                {label}
              </a>
            </span>
          );
        }
        return beforeEl;
      });

      const remainder = cleanLine.substring(cursor);
      const remainderEl = remainder ? <span key={`rem-${lineIdx}`}>{remainder}</span> : null;

      const lineContent = (
        <>
          {elements}
          {remainderEl}
        </>
      );

      if (isBullet) {
        return (
          <li
            key={lineIdx}
            className="ml-4 list-disc pl-1 text-muted-foreground my-1 leading-relaxed text-sm"
          >
            {lineContent}
          </li>
        );
      }

      return (
        <p key={lineIdx} className="leading-relaxed my-1 text-sm min-h-[1rem]">
          {lineContent}
        </p>
      );
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 font-sans">
      <div className="flex flex-col items-end">
        {/* Chat window */}
        {open && (
          <div className="mb-3 w-[360px] sm:w-[380px] max-w-[90vw] h-[520px] max-h-[80vh] flex flex-col rounded-2xl border border-border/60 bg-card shadow-2xl overflow-hidden animate-in slide-in-from-bottom-5 fade-in duration-300">
            {/* Header */}
            <div className="flex items-center justify-between bg-gradient-warm px-4 py-3.5 text-white shadow-md">
              <div className="flex items-center gap-2.5">
                <div className="relative flex h-9 w-9 items-center justify-center rounded-full bg-white/10 backdrop-blur-md">
                  <Sparkles className="h-4.5 w-4.5 text-gold animate-pulse" />
                  <span className="absolute bottom-0 right-0 h-2.5 w-2.5 rounded-full bg-green-500 border border-card"></span>
                </div>
                <div>
                  <h3 className="font-display font-bold text-base leading-tight">KalaKart Guide</h3>
                  <p className="text-[10px] text-white/80 font-medium">Online Artisan Assistant</p>
                </div>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full p-1.5 hover:bg-white/10 text-white/90 hover:text-white transition-colors"
                aria-label="Close chat"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages Log */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-muted/10 custom-scrollbar">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`flex flex-col ${m.role === "user" ? "items-end" : "items-start"} animate-in fade-in slide-in-from-bottom-1 duration-200`}
                >
                  <span className="text-[10px] text-muted-foreground px-1 mb-1 font-medium">
                    {m.role === "user" ? "You" : "Guide"}
                  </span>
                  <div
                    className={`rounded-2xl px-4 py-2.5 max-w-[85%] shadow-sm text-foreground break-words ${
                      m.role === "user"
                        ? "bg-terracotta/10 rounded-tr-none border border-terracotta/15"
                        : "bg-card rounded-tl-none border border-border/40"
                    }`}
                  >
                    {formatMessageText(m.text)}
                  </div>
                </div>
              ))}

              {/* Typing Indicator */}
              {loading && (
                <div className="flex flex-col items-start animate-in fade-in duration-200">
                  <span className="text-[10px] text-muted-foreground px-1 mb-1 font-medium">
                    Guide
                  </span>
                  <div className="flex items-center gap-1 bg-card rounded-2xl rounded-tl-none border border-border/40 px-4 py-3.5 shadow-sm">
                    <span
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                      style={{ animationDelay: "0ms" }}
                    ></span>
                    <span
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                      style={{ animationDelay: "150ms" }}
                    ></span>
                    <span
                      className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground/60"
                      style={{ animationDelay: "300ms" }}
                    ></span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {!loading && messages.length <= 2 && (
              <div className="px-4 py-2 bg-muted/5 border-t border-border/30 flex flex-wrap gap-1.5 justify-start">
                {quickActions.map((action, idx) => (
                  <button
                    key={idx}
                    onClick={() => void send(action.prompt)}
                    className="text-xs bg-secondary/70 hover:bg-accent/40 text-secondary-foreground border border-border/40 hover:border-accent/60 px-3 py-1.5 rounded-full transition-all duration-200 cursor-pointer shadow-sm hover:scale-[1.02]"
                  >
                    {action.label}
                  </button>
                ))}
              </div>
            )}

            {/* Input Area */}
            <div className="p-3 border-t border-border/60 bg-card">
              <div className="flex items-center gap-2 bg-muted/30 border border-border/80 focus-within:border-terracotta focus-within:ring-1 focus-within:ring-terracotta rounded-full pl-4 pr-1.5 py-1.5 transition-all">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about products, materials, artisans..."
                  className="flex-1 bg-transparent text-sm text-foreground focus:outline-none"
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && !loading) {
                      e.preventDefault();
                      void send();
                    }
                  }}
                  disabled={loading}
                />
                <button
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-terracotta hover:bg-terracotta/95 text-white transition-all shadow-md active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  onClick={() => void send()}
                  disabled={loading || !input.trim()}
                  aria-label="Send message"
                >
                  {loading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Send className="h-3.5 w-3.5 pl-0.5" />
                  )}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* FAB Toggle Button */}
        <button
          className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-warm text-white shadow-warm hover:shadow-lg hover:scale-110 active:scale-95 transition-all duration-300 relative group cursor-pointer"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle chat"
        >
          {/* Ring ping animation when closed */}
          {!open && (
            <span className="absolute inset-0 rounded-full bg-gradient-warm opacity-40 animate-ping group-hover:animate-none"></span>
          )}

          <div className="relative h-6 w-6">
            <MessageSquare
              className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${
                open ? "rotate-90 opacity-0 scale-75" : "rotate-0 opacity-100 scale-100"
              }`}
            />
            <X
              className={`absolute inset-0 h-6 w-6 transition-all duration-300 ${
                open ? "rotate-0 opacity-100 scale-100" : "-rotate-90 opacity-0 scale-75"
              }`}
            />
          </div>
        </button>
      </div>
    </div>
  );
}
