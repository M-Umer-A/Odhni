import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send } from 'lucide-react';

const topics = [
  { label: 'Shipping & delivery', key: 'shipping' },
  { label: 'Sizing & fit', key: 'sizing' },
  { label: 'Custom orders', key: 'custom' },
  { label: 'Pricing', key: 'pricing' },
  { label: 'Fabric & care', key: 'fabric' },
  { label: 'Track my order', key: 'track' },
  { label: 'Talk to a person', key: 'human' },
];

const responses = {
  shipping:
    "We ship worldwide. Most orders reach Europe, the US, and Canada in 10–14 days after stitching is complete — you'll get a tracking link the moment it leaves the workshop.",
  sizing:
    "Every piece is made to your measurements. We'll send you a simple measurement guide, and if you'd like, we can hop on a quick video call to double-check fit before we cut fabric.",
  custom:
    'Yes — every design in the Design Your Order section can be adjusted in fabric, color, or fit. Tell us what occasion it\'s for and we\'ll walk you through it.',
  pricing:
    "Prices are listed on every piece, starting from $60 for kids' wear up to $310+ for full bridal lehngas. Custom embroidery density can shift the price slightly — we'll always confirm before you commit.",
  fabric:
    "Most pieces are pure cotton, silk blends, or raw silk depending on the design. For care: hand-wash or dry clean recommended for embroidered pieces, to protect the threadwork.",
  track:
    "Once your order ships, you'll get a tracking link by WhatsApp or email automatically. If you haven't received one and it's been over 2 weeks, message us and we'll check immediately.",
  human:
    'Of course. Message us on WhatsApp at +92 316 3736154 and someone from the team will pick it up directly.',
  fallback:
    "Thanks for asking — for anything specific to your order, the fastest answer comes from our team on WhatsApp. Want me to point you there?",
};

function TypingBubble() {
  return (
    <div className="bg-paper-dim self-start rounded-xl rounded-bl-sm px-3 py-2.5 flex gap-1 items-center w-fit">
      <span className="w-1.5 h-1.5 rounded-full bg-ink/40 typing-dot" style={{ animationDelay: '0s' }} />
      <span className="w-1.5 h-1.5 rounded-full bg-ink/40 typing-dot" style={{ animationDelay: '0.15s' }} />
      <span className="w-1.5 h-1.5 rounded-full bg-ink/40 typing-dot" style={{ animationDelay: '0.3s' }} />
    </div>
  );
}

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      from: 'bot',
      text: "Hi, I'm here to help. Ask about shipping, sizing, pricing, or pick a topic below.",
    },
  ]);
  const [typing, setTyping] = useState(false);
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, typing, open]);

  const send = (text, key) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: 'user', text }]);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const reply = key ? responses[key] : responses.fallback;
      setTyping(false);
      setMessages((m) => [...m, { from: 'bot', text: reply }]);
    }, 700 + Math.random() * 500);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        aria-label={open ? 'Close chat' : 'Open chat'}
        className="fixed bottom-6 right-6 z-[90] w-14 h-14 rounded-full bg-navy hover:bg-navy-deep text-paper flex items-center justify-center shadow-xl shadow-black/20 transition-colors cursor-pointer"
      >
        {open ? <X size={22} /> : <MessageCircle size={22} />}
      </button>

      {open && (
        <div className="fixed bottom-24 right-6 z-[90] w-[90vw] max-w-sm h-[30rem] bg-paper rounded-2xl shadow-2xl shadow-black/20 border border-ink/10 flex flex-col overflow-hidden chat-pop">
          <div className="bg-navy text-paper px-4 py-3 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-brass-light" />
            <div>
              <p className="font-display text-sm leading-tight">Odhni Support</p>
              <p className="text-paper/50 text-[11px]">Usually replies in a few minutes</p>
            </div>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto px-4 py-4 flex flex-col gap-3">
            {messages.map((m, i) => (
              <div
                key={i}
                className={`max-w-[85%] text-sm px-3 py-2 rounded-xl leading-relaxed ${
                  m.from === 'bot'
                    ? 'bg-paper-dim text-ink self-start rounded-bl-sm'
                    : 'bg-navy text-paper self-end rounded-br-sm'
                }`}
              >
                {m.text}
              </div>
            ))}
            {typing && <TypingBubble />}
          </div>

          <div className="px-4 pb-2 flex flex-wrap gap-2 max-h-20 overflow-y-auto">
            {topics.map((t) => (
              <button
                key={t.key}
                onClick={() => send(t.label, t.key)}
                className="text-xs border border-navy/25 text-navy hover:bg-navy hover:text-paper rounded-full px-3 py-1.5 transition-colors cursor-pointer"
              >
                {t.label}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex items-center gap-2 border-t border-ink/10 px-3 py-3"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 bg-transparent text-sm text-ink placeholder:text-ink/40 outline-none"
            />
            <button
              type="submit"
              aria-label="Send"
              className="w-8 h-8 rounded-full bg-navy text-paper flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
