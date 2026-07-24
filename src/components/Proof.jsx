import { useState } from 'react';
import { Play, X } from 'lucide-react';
import StitchHeading from './StitchHeading';

const videos = [
  { name: 'Aiman K.', tag: '@aimanstyles · Germany', note: 'Unboxing the Cut Dana Maxi' },
  { name: 'Zoya R.', tag: '@zoyawears · UK', note: 'Fitting review — true to size' },
  { name: 'Client, Toronto', tag: 'Verified buyer', note: 'From order to Eid morning' },
];

export default function Proof() {
  const [open, setOpen] = useState(null);

  return (
    <section className="bg-ink py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <StitchHeading
          eyebrow="Not just captions — proof"
          title="Watch real clients open real orders."
          dark
          className="mb-14"
        />
        <div className="grid sm:grid-cols-3 gap-6">
          {videos.map((v, i) => (
            <button
              key={v.name}
              onClick={() => setOpen(i)}
              className="group relative aspect-[3/4] rounded-2xl bg-charcoal border border-paper/10 overflow-hidden text-left cursor-pointer"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent z-10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="w-14 h-14 rounded-full bg-paper/90 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={22} className="text-ink ml-0.5" fill="currentColor" />
                </span>
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-4 z-20">
                <p className="font-display text-paper text-lg">{v.name}</p>
                <p className="text-brass-light text-xs">{v.tag}</p>
                <p className="text-paper/60 text-xs mt-1">{v.note}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 bg-ink/95 z-[100] flex items-center justify-center p-6"
          onClick={() => setOpen(null)}
        >
          <div className="max-w-md w-full text-center">
            <button
              className="ml-auto mb-4 text-paper/70 hover:text-brass-light flex items-center gap-1 text-sm"
              onClick={() => setOpen(null)}
            >
              <X size={16} /> Close
            </button>
            <div className="aspect-[9/16] bg-charcoal rounded-2xl border border-paper/15 flex items-center justify-center">
              <p className="text-paper/40 text-sm px-6">
                Video placeholder — drop in the real reel/UGC clip here from{' '}
                {videos[open].name}.
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
