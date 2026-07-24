import { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import StitchHeading from './StitchHeading';

const faqs = [
  {
    q: 'How long does an order take?',
    a: 'Ready-to-ship pieces leave the workshop in 3–5 days. Fully custom, made-to-measure pieces take 2–3 weeks depending on embroidery detail.',
  },
  {
    q: 'How do I know my size will fit?',
    a: "We'll send a simple measurement guide and can hop on a quick video call before we cut any fabric — you approve the fit before we stitch.",
  },
  {
    q: 'Do you ship internationally, and what does it cost?',
    a: "Yes, worldwide. Shipping cost depends on destination and is quoted upfront before you order — no surprises at checkout.",
  },
  {
    q: 'What if the color looks different in person?',
    a: 'Every product photo is unedited studio photography. If you want extra reassurance, ask for a fabric close-up video before we start stitching.',
  },
  {
    q: 'Can I customize fabric, color, or embroidery?',
    a: 'Most designs can be adjusted in color or embroidery density. Tell us what you have in mind in the Design Your Order section above and we will confirm feasibility.',
  },
  {
    q: "What's your return policy?",
    a: "Because every piece is made or altered to your measurements, we don't offer size-based returns — but we do offer free alterations within 15 days of delivery if the fit is off.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-paper py-24 px-6 md:px-12">
      <div className="max-w-3xl mx-auto">
        <StitchHeading eyebrow="Before you ask" title="Frequently asked questions" align="center" className="mx-auto mb-12" />
        <div className="flex flex-col gap-3">
          {faqs.map((f, i) => {
            const isOpen = openIndex === i;
            return (
              <div key={f.q} className="border border-ink/10 rounded-xl overflow-hidden bg-paper-dim">
                <button
                  onClick={() => setOpenIndex(isOpen ? null : i)}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                >
                  <span className="font-display text-ink text-base md:text-lg">{f.q}</span>
                  <span className="shrink-0 w-7 h-7 rounded-full bg-navy/10 flex items-center justify-center">
                    {isOpen ? (
                      <Minus size={14} className="text-navy" />
                    ) : (
                      <Plus size={14} className="text-navy" />
                    )}
                  </span>
                </button>
                <div
                  className="grid transition-all duration-300 ease-in-out"
                  style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                >
                  <div className="overflow-hidden">
                    <p className="px-5 pb-4 text-ink/60 text-sm leading-relaxed">{f.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
