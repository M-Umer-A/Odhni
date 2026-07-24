import { Globe2, Ruler, Video, MessageCircle } from 'lucide-react';

const items = [
  { icon: Globe2, label: 'Worldwide shipping' },
  { icon: Ruler, label: 'Free measurement guide' },
  { icon: Video, label: 'Video-call fittings' },
  { icon: MessageCircle, label: 'Reviews from 40+ countries' },
];

export default function TrustBar() {
  return (
    <div className="bg-navy py-5">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex flex-wrap justify-center gap-x-10 gap-y-3">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-2 text-paper/85 text-sm">
            <Icon size={16} className="text-brass-light" />
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
