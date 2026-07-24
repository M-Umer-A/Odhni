import StitchHeading from './StitchHeading';

const timeline = [
  { year: '2010', text: 'Started as a small hand-embroidery workshop in Karachi.' },
  { year: '2016', text: "Grew into Pakistan's go-to name for bridal cut-dana work." },
  { year: '2021', text: 'Began shipping worldwide, to clients across Europe & North America.' },
  { year: 'Now', text: 'Bringing the same craft online — with real transparency, at last.' },
];

export default function About() {
  return (
    <section id="about" className="bg-paper py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-start">
        <div>
          <StitchHeading eyebrow="Our story" title="Fifteen years of hand-stitched craft." />
          <p className="text-ink/60 leading-relaxed mt-6 max-w-md">
            Every piece still passes through the same karigars who hand-set every
            dabka, gota and pearl by needle — not machine. What's changed is how
            you get to see it: real pricing, real fabric close-ups, and a fitting
            process that doesn't leave it to chance.
          </p>
        </div>
        <div className="flex flex-col gap-6">
          {timeline.map((t, i) => (
            <div key={t.year} className="flex gap-5">
              <div className="flex flex-col items-center">
                <span className="font-display text-navy text-sm w-14 shrink-0">{t.year}</span>
                {i < timeline.length - 1 && (
                  <span className="w-px flex-1 bg-ink/15 mt-2" />
                )}
              </div>
              <p className="text-ink/70 text-sm pb-6 leading-relaxed">{t.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
