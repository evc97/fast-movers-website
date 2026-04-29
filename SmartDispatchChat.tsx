import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Phone } from "lucide-react";

type Msg = { from: "bot" | "user"; text: string };

const isLunch = () => {
  const h = new Date().getHours();
  return h === 12; // 12:00 - 12:59
};

export function SmartDispatchChat() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<"greet" | "phone" | "details" | "sent">("greet");
  const [phone, setPhone] = useState("");
  const [details, setDetails] = useState("");
  const [messages, setMessages] = useState<Msg[]>([
    { from: "bot", text: "Need a hand? We're ready when you are." },
  ]);
  const [autoReplied, setAutoReplied] = useState(false);
  const timerRef = useRef<number | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const lunch = isLunch();

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 9999, behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const startAutoReplyTimer = () => {
    if (autoReplied) return;
    timerRef.current = window.setTimeout(() => {
      setMessages((m) => [
        ...m,
        {
          from: "bot",
          text:
            "We've got you covered! Dispatching now — we'll be in touch shortly. For immediate help, call or text (931) 434-1995.",
        },
      ]);
      setAutoReplied(true);
    }, 10000);
  };

  const submitPhone = () => {
    if (!phone.trim()) return;
    setMessages((m) => [
      ...m,
      { from: "user", text: phone },
      { from: "bot", text: "Got it. Tell us about your move — date, size, from and to." },
    ]);
    setStep("details");
    startAutoReplyTimer();
  };

  const submitDetails = () => {
    if (!details.trim()) return;
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setMessages((m) => [
      ...m,
      { from: "user", text: details },
      {
        from: "bot",
        text:
          "Thanks! Sending this straight to dispatch. Expect a text or call shortly at " + phone + ".",
      },
    ]);
    setStep("sent");
  };

  return (
    <>
      {!open && (
        <button
          onClick={() => {
            setOpen(true);
            if (step === "greet") setStep("phone");
          }}
          className="fixed bottom-6 right-6 z-50 group"
          aria-label="Open Smart Dispatch chat"
        >
          <div
            className="relative w-16 h-16 rounded-full flex items-center justify-center text-white"
            style={{
              background: "var(--gradient-maroon)",
              boxShadow: "var(--shadow-glow), var(--shadow-maroon)",
            }}
          >
            <MessageCircle size={26} />
            <span
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full border-2 border-white pulse-dot"
              style={{ background: lunch ? "oklch(0.75 0.15 80)" : "oklch(0.65 0.20 145)" }}
            />
          </div>
          <div className="absolute right-20 top-1/2 -translate-y-1/2 whitespace-nowrap glass-panel px-3 py-2 text-xs font-display tracking-wider opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
            Smart Dispatch
          </div>
        </button>
      )}

      {open && (
        <div className="fixed bottom-6 right-6 z-50 w-[min(92vw,380px)] glass-panel overflow-hidden flex flex-col" style={{ maxHeight: "78vh" }}>
          <div
            className="px-4 py-3 flex items-center justify-between text-white"
            style={{ background: "var(--gradient-maroon)" }}
          >
            <div className="flex items-center gap-2">
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-white text-foreground flex items-center justify-center font-display font-black text-sm">
                  FM
                </div>
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white"
                  style={{ background: lunch ? "oklch(0.75 0.15 80)" : "oklch(0.65 0.20 145)" }}
                />
              </div>
              <div className="leading-tight">
                <div className="font-display font-bold text-sm tracking-wider">SMART DISPATCH</div>
                <div className="text-[10px] tracking-widest opacity-90 uppercase">
                  {lunch ? "On Lunch Break · 12–1 PM" : "Online · We reply fast"}
                </div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} aria-label="Close chat" className="p-1 hover:opacity-80">
              <X size={18} />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3" style={{ background: "oklch(0.98 0.003 20)" }}>
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[80%] px-3.5 py-2.5 text-sm leading-relaxed rounded-2xl ${
                    m.from === "user"
                      ? "rounded-br-sm text-white"
                      : "rounded-bl-sm text-foreground"
                  }`}
                  style={{
                    background:
                      m.from === "user"
                        ? "var(--gradient-maroon)"
                        : "oklch(1 0 0)",
                    border: m.from === "bot" ? "1px solid oklch(0.42 0.15 20 / 0.15)" : "none",
                  }}
                >
                  {m.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-border" style={{ background: "oklch(1 0 0)" }}>
            {step === "phone" && (
              <>
                <p className="text-xs text-muted-foreground mb-2">
                  What's the best mobile number for us to text you a quote in case we get disconnected?
                </p>
                <div className="flex gap-2">
                  <input
                    type="tel"
                    inputMode="tel"
                    placeholder="(931) 555-0100"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && submitPhone()}
                    className="flex-1 bg-white border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary"
                  />
                  <button onClick={submitPhone} className="btn-liquid !px-3 !py-2 !text-xs">
                    <Send size={14} />
                  </button>
                </div>
              </>
            )}
            {step === "details" && (
              <div className="flex gap-2">
                <input
                  placeholder="Move date, size, from → to"
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && submitDetails()}
                  className="flex-1 bg-white border border-border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-primary"
                />
                <button onClick={submitDetails} className="btn-liquid !px-3 !py-2 !text-xs">
                  <Send size={14} />
                </button>
              </div>
            )}
            {step === "sent" && (
              <a href="tel:9314341995" className="btn-liquid w-full">
                <Phone size={14} /> Call (931) 434-1995
              </a>
            )}
          </div>
        </div>
      )}
    </>
  );
}
