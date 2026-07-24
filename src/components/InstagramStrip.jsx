import clientBlue from '../assets/products/client-blue.png';
import clientGreen from '../assets/products/client-green.png';
import clientYellow from '../assets/products/client-yellow.png';
// import kaftanWhite from '../assets/products/kaftan-white.png';
// import kaftanNavy from '../assets/products/kaftan-navy.png';
import lehngaBlue from '../assets/products/lehnga-blue.png';
import suitBrown from '../assets/products/suit-brown.png';

const photos = [clientBlue, clientGreen, clientYellow, kaftanWhite, kaftanNavy, lehngaBlue, suitBrown];
const loopPhotos = [...photos, ...photos];

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function InstagramStrip() {
  return (
    <section className="bg-paper py-16 overflow-hidden border-y border-ink/10">
      <div className="max-w-6xl mx-auto px-6 md:px-12 flex items-center justify-between mb-8">
        <div className="flex items-center gap-2">
          <InstagramIcon className="text-navy" />
          <p className="font-display text-ink text-lg">@odhni2010 · 394K followers</p>
        </div>
        <a
          href="https://www.instagram.com/odhni2010/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-navy text-sm hover:underline"
        >
          Follow along →
        </a>
      </div>
      <div className="flex gap-4 marquee-track w-max">
        {loopPhotos.map((p, i) => (
          <div key={i} className="w-40 h-52 md:w-48 md:h-60 rounded-xl overflow-hidden border border-ink/10 shrink-0 bg-paper-dim">
            <img src={p} alt="" className="w-full h-full object-cover" />
          </div>
        ))}
      </div>
    </section>
  );
}
