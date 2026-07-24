import { MessageCircle, ShoppingBag } from 'lucide-react';

export default function StickyCTA() {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-[80] bg-paper border-t border-ink/10 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] px-4 py-3 flex gap-3">
      <a
        href="#customize"
        className="flex-1 flex items-center justify-center gap-2 bg-navy text-paper font-semibold text-sm py-3 rounded-full"
      >
        <ShoppingBag size={16} /> Design Your Order
      </a>
      <a
        href="https://wa.me/923163736154"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center justify-center gap-2 border border-navy text-navy font-semibold text-sm px-4 py-3 rounded-full"
      >
        <MessageCircle size={16} />
      </a>
    </div>
  );
}
