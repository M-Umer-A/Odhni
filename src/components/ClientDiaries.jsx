import StitchHeading from './StitchHeading';
import clientBlue from '../assets/products/client-blue.png';
import clientGreen from '../assets/products/client-green.png';
import clientYellow from '../assets/products/client-yellow.png';
import lehngaBlue from '../assets/products/lehnga-blue.png';
// import kaftanWhite from '../assets/products/kaftan-white.png';
import suitBrown from '../assets/products/suit-brown.png';

const clients = [
  { caption: 'Eid morning, in the family fit', photo: clientBlue },
  { caption: 'A quiet moment before the event', photo: clientGreen },
  { caption: 'Ready for the reception', photo: clientYellow },
  { caption: 'Mirror-work lehnga, styled for the aisle', photo: lehngaBlue },
  { caption: 'Ivory kaftan, worn for mehndi morning', photo: kaftanWhite },
  { caption: 'Everyday threadwork, dressed up', photo: suitBrown },
];

export default function ClientDiaries() {
  return (
    <section id="diaries" className="bg-paper-dim py-24 px-6 md:px-12">
      <div className="max-w-6xl mx-auto">
        <StitchHeading
          eyebrow="Client Diaries"
          title="Real orders, worn on the real day."
          className="mb-14"
        />
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-5">
          {clients.map((c, i) => (
            <div key={i} className="relative aspect-square rounded-2xl overflow-hidden border border-ink/10 bg-paper">
              <img src={c.photo} alt={c.caption} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/0 to-transparent" />
              <p className="absolute bottom-4 left-4 right-4 text-paper text-sm font-display">
                {c.caption}
              </p>
            </div>
          ))}
        </div>
        <p className="text-ink/40 text-sm mt-8 text-center">
          Swap in captions with real client permission and location once the client shares them.
        </p>
      </div>
    </section>
  );
}
