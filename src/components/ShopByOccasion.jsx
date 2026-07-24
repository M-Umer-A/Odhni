import StitchHeading from './StitchHeading';
import lehngaBlue from '../assets/products/lehnga-blue.png';
// import kaftanNavy from '../assets/products/kaftan-navy.png';
import suitBrown from '../assets/products/suit-brown.png';
import suitLavender from '../assets/products/suit-lavender.png';

const occasions = [
  { name: 'Bridal & Formal', desc: 'Mirror work, silk, full-flare lehngas', photo: lehngaBlue },
  { name: 'Everyday Elegance', desc: 'Embroidered kaftans & cotton suits', photo: kaftanNavy },
  { name: 'Understated Luxury', desc: 'Tonal threadwork, silk blends', photo: suitBrown },
  { name: "Kids' Collection", desc: 'Matching family sets available', photo: suitLavender },
];

export default function ShopByOccasion() {
  return (
    <section id="occasions" className="bg-paper py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <StitchHeading
          eyebrow="Shop by moment"
          title="Every order starts with an occasion, not a category."
          className="mb-14"
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {occasions.map((o) => (
            <a
              href="#customize"
              key={o.name}
              className="group rounded-2xl border border-ink/10 overflow-hidden bg-paper-dim transition-transform hover:-translate-y-1"
            >
              <div className="aspect-square bg-paper flex items-center justify-center p-6 overflow-hidden">
                <img
                  src={o.photo}
                  alt={o.name}
                  className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-5 border-t border-ink/10">
                <h3 className="font-display text-ink text-lg">{o.name}</h3>
                <p className="text-ink/50 text-sm mt-1">{o.desc}</p>
                <span className="text-navy text-xs mt-3 inline-block opacity-0 group-hover:opacity-100 transition-opacity">
                  Explore designs →
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
