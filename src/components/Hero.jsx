import { useEffect, useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, PlayCircle } from 'lucide-react';
import lehngaBlue from '../assets/products/lehnga-blue.png';
// import kaftanNavy from '../assets/products/kaftan-navy.png';
import suitBrown from '../assets/products/suit-brown.png';

const slides = [
  { photo: lehngaBlue, name: 'Sky Blue Mirror-Work Lehnga', price: 'From $310' },
  { photo: kaftanNavy, name: 'Embroidered Kaftan — Navy Garden', price: 'From $95' },
  { photo: suitBrown, name: 'Chocolate Threadwork Suit', price: 'From $120' },
];

const SLIDE_DURATION = 5000;

export default function Hero() {
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [progressKey, setProgressKey] = useState(0);
  const stageRef = useRef(null);

  useEffect(() => {
    const t = setTimeout(() => setLoaded(true), 100);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const timer = setInterval(() => {
      setActive((a) => (a + 1) % slides.length);
      setProgressKey((k) => k + 1);
    }, SLIDE_DURATION);
    return () => clearInterval(timer);
  }, []);

  const goTo = (i) => {
    setActive(i);
    setProgressKey((k) => k + 1);
  };

  const handleMouseMove = (e) => {
    const rect = stageRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: px * 8, y: py * -8 });
  };

  return (
    <section
      id="top"
      className="relative min-h-screen bg-paper flex items-center pt-28 pb-16 px-6 md:px-12 overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, #171512 1px, transparent 1px), linear-gradient(to bottom, #171512 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      {/* soft jewel-toned glow, adds richness without abandoning the clean base */}
      <div className="absolute -top-40 -right-40 w-[36rem] h-[36rem] rounded-full bg-emerald/10 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-20 w-[28rem] h-[28rem] rounded-full bg-navy/10 blur-3xl pointer-events-none" />

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-[1.05fr_0.95fr] gap-12 items-center w-full">
        <div>
          <span
            className={`inline-block text-navy text-xs tracking-[0.3em] uppercase font-semibold mb-6 transition-all duration-700 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'
            }`}
          >
            Pakistan's Fashion House Since 2010
          </span>

          <h1 className="font-display font-semibold text-ink text-5xl md:text-6xl lg:text-[4.2rem] leading-[1.05] overflow-hidden">
            <span className="block overflow-hidden">
              <span
                className={`block ${loaded ? 'text-reveal' : ''}`}
                style={{ clipPath: loaded ? undefined : 'inset(0 100% 0 0)' }}
              >
                Make Your
              </span>
            </span>
            <span className="block overflow-hidden">
              <span
                className={`block text-navy ${loaded ? 'text-reveal' : ''}`}
                style={{
                  clipPath: loaded ? undefined : 'inset(0 100% 0 0)',
                  animationDelay: '0.15s',
                  animationFillMode: 'both',
                }}
              >
                Occasions Perfect
              </span>
            </span>
          </h1>

          <p
            className={`text-ink/60 text-lg mt-6 max-w-lg leading-relaxed transition-all duration-700 delay-300 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Each piece is hand-embroidered in our Karachi workshop and fitted to your
            measurements before it ships. You'll see the price, the fabric, and the
            fit up front — no back-and-forth required.
          </p>
          <div
            className={`flex flex-wrap gap-4 mt-9 transition-all duration-700 delay-500 ${
              loaded ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            <a
              href="#customize"
              className="inline-flex items-center gap-2 bg-navy hover:bg-navy-deep text-paper font-semibold px-7 py-3.5 rounded-full transition-colors"
            >
              Design Your Order <ArrowRight size={18} />
            </a>
            <a
              href="#diaries"
              className="inline-flex items-center gap-2 border border-ink/20 hover:border-navy text-ink px-7 py-3.5 rounded-full transition-colors"
            >
              <PlayCircle size={18} /> See Real Client Deliveries
            </a>
          </div>
        </div>

        {/* Carousel with clip-path wipe transitions + mouse parallax tilt */}
        <div
          ref={stageRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: 0, y: 0 })}
          className={`relative transition-all duration-1000 delay-300 ${
            loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
          }`}
          style={{ perspective: 1200 }}
        >
          <motion.div
            animate={{ rotateY: tilt.x, rotateX: tilt.y }}
            transition={{ type: 'spring', stiffness: 120, damping: 12 }}
            className="relative rounded-[2rem] overflow-hidden border border-ink/10 shadow-xl shadow-ink/10 aspect-[3/4] bg-paper-dim"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <AnimatePresence mode="wait">
              <motion.img
                key={active}
                src={slides[active].photo}
                alt={slides[active].name}
                initial={{ clipPath: 'inset(0 0 0 100%)' }}
                animate={{ clipPath: 'inset(0 0 0 0%)' }}
                exit={{ clipPath: 'inset(0 100% 0 0)' }}
                transition={{ duration: 0.7, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-0 w-full h-full object-contain p-8"
              />
            </AnimatePresence>

            {/* progress-bar indicators (Stories-style) instead of plain dots */}
            <div className="absolute top-4 left-4 right-4 flex gap-1.5">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goTo(i)}
                  aria-label={`Slide ${i + 1}`}
                  className="flex-1 h-[3px] rounded-full bg-ink/15 overflow-hidden cursor-pointer"
                >
                  {i === active && (
                    <span
                      key={progressKey}
                      className="block h-full bg-navy progress-fill"
                      style={{ animationDuration: `${SLIDE_DURATION}ms` }}
                    />
                  )}
                  {i < active && <span className="block h-full bg-navy" />}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="absolute -bottom-5 -left-5 bg-ink text-paper rounded-2xl px-5 py-3 shadow-xl hidden sm:block">
            <p className="font-display text-sm leading-tight">{slides[active].name}</p>
            <p className="text-brass-light text-xs mt-0.5">{slides[active].price}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
