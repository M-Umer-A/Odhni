import { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, MessageCircle, Loader2 } from 'lucide-react';
import StitchHeading from './StitchHeading';
import Mannequin from './Mannequin';
import { skinTones, hairColors, dresses } from '../data/customize';
import { removeBackground } from '../utils/removeBackground';

export default function Customize() {
  const [dressId, setDressId] = useState(dresses[0].id);
  const [skinId, setSkinId] = useState(skinTones[2].id);
  const [hairId, setHairId] = useState(hairColors[1].id);
  const [processedDress, setProcessedDress] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const activeDress = dresses.find((d) => d.id === dressId);
  const activeSkin = skinTones.find((s) => s.id === skinId);
  const activeHair = hairColors.find((h) => h.id === hairId);

  // Process dress when selected
  useEffect(() => {
    if (!activeDress) return;

    let cancelled = false;
    setLoading(true);
    setError(null);

    // Use canvas-based background removal
    removeBackground(activeDress.photo, 200)
      .then((dataUrl) => {
        if (!cancelled) {
          setProcessedDress(dataUrl);
          setLoading(false);
          console.log('✅ Background removed successfully');
        }
      })
      .catch((err) => {
        if (!cancelled) {
          console.error('Background removal failed:', err);
          setError('Failed to remove background');
          setLoading(false);
          // Fallback: use original image
          setProcessedDress(activeDress.photo);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [activeDress]);

  const waMessage = encodeURIComponent(
    `Hi Odhni! I'm interested in the ${activeDress?.name || 'design'} (${activeDress?.price || ''}).` +
      ` My skin tone is ${activeSkin?.label?.toLowerCase() || 'medium'}.` +
      ` Could you help me with sizing and fabric options?`
  );

  return (
    <section id="customize" className="bg-paper-dim py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <StitchHeading
          eyebrow="Design your order"
          title="See it worn. Then tell us your fit."
          align="center"
          className="mx-auto mb-14"
        />

        <div className="grid md:grid-cols-[1fr_1.05fr] gap-10 items-start">
          {/* Mannequin Stage */}
          <div>
            <div className="relative bg-gradient-to-b from-paper to-paper-dim rounded-2xl border border-ink/10 shadow-sm h-[460px] md:h-[560px] overflow-hidden">
              {/* Base Mannequin */}
              <Mannequin skin={activeSkin?.hex || '#e8c9a0'} hair={activeHair?.hex || '#1a1a1a'} />

              {/* Dress Overlay - with transparent background */}
              <AnimatePresence mode="wait">
                {!loading && processedDress && (
                  <motion.img
                    key={processedDress}
                    src={processedDress}
                    alt={activeDress?.name || 'Dress'}
                    initial={{ opacity: 0, scale: 0.95, y: 10 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95, y: -6 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 w-full h-full object-contain object-bottom p-6 md:p-10"
                  />
                )}
              </AnimatePresence>

              {loading && (
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-paper/60 backdrop-blur-sm">
                  <Loader2 size={22} className="text-navy animate-spin" />
                  <p className="text-ink/50 text-xs">Removing background...</p>
                </div>
              )}

              {error && !loading && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-amber-50 text-amber-700 text-xs px-4 py-2 rounded-full border border-amber-200">
                  ⚠️ Using original image
                </div>
              )}
            </div>

            {/* Dress Thumbnails */}
            <div className="grid grid-cols-5 gap-3 mt-4">
              {dresses.map((d) => (
                <button
                  key={d.id}
                  onClick={() => setDressId(d.id)}
                  className={`rounded-xl border-2 overflow-hidden aspect-square bg-paper transition-colors ${
                    dressId === d.id ? 'border-navy ring-2 ring-navy/20' : 'border-ink/10 hover:border-ink/30'
                  }`}
                >
                  <img src={d.photo} alt={d.name} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info Panel */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-brass text-xs tracking-[0.2em] uppercase font-semibold mb-2">
                {activeDress?.price || '—'}
              </p>
              <h3 className="font-display text-ink text-2xl md:text-3xl leading-tight">
                {activeDress?.name || 'Select a design'}
              </h3>
              <p className="text-ink/50 text-sm mt-2">{activeDress?.fabric || ''}</p>
              {activeDress?.tagline && (
                <p className="text-ink/70 italic font-display text-lg mt-4">
                  &ldquo;{activeDress.tagline}&rdquo;
                </p>
              )}
            </div>

            {/* Personalization */}
            <div className="bg-paper rounded-2xl border border-ink/10 p-6">
              <p className="font-display text-ink text-lg mb-1">Personalize your fit</p>
              <p className="text-ink/50 text-xs mb-5">
                Changes the preview model — helps us recommend the most flattering combination.
              </p>

              <p className="text-ink/70 text-xs tracking-wide uppercase font-semibold mb-3">Skin tone</p>
              <div className="flex gap-2.5 flex-wrap mb-6">
                {skinTones.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSkinId(s.id)}
                    className={`w-9 h-9 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center ${
                      skinId === s.id ? 'border-navy scale-110' : 'border-ink/15'
                    }`}
                    style={{ backgroundColor: s.hex }}
                  >
                    {skinId === s.id && <Check size={14} className="text-ink/70" />}
                  </button>
                ))}
              </div>

              <p className="text-ink/70 text-xs tracking-wide uppercase font-semibold mb-3">Hair color</p>
              <div className="flex gap-2.5 flex-wrap">
                {hairColors.map((h) => (
                  <button
                    key={h.id}
                    onClick={() => setHairId(h.id)}
                    className={`w-9 h-9 rounded-full border-2 transition-transform hover:scale-110 flex items-center justify-center ${
                      hairId === h.id ? 'border-navy scale-110' : 'border-ink/15'
                    }`}
                    style={{ backgroundColor: h.hex }}
                  >
                    {hairId === h.id && <Check size={14} className="text-paper" />}
                  </button>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href={`https://wa.me/923163736154?text=${waMessage}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-deep text-paper font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              <MessageCircle size={18} />
              Request this design on WhatsApp
            </a>
            <p className="text-ink/40 text-xs -mt-4">
              Every piece is made to your measurements — we'll follow up with a sizing guide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}