import { MessageCircle, Mail } from 'lucide-react';
import StitchHeading from './StitchHeading';

export default function Contact() {
  return (
    <section id="contact" className="bg-paper-dim py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <StitchHeading eyebrow="Get in touch" title="Questions before you order? Ask us anything." />
          <div className="flex flex-col gap-4 mt-8">
            <a
              href="https://wa.me/923163736154"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 text-ink font-medium hover:text-navy transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center">
                <MessageCircle size={18} className="text-navy" />
              </span>
              WhatsApp: +92 316 3736154
            </a>
            <a
              href="mailto:hello@odhni.com"
              className="flex items-center gap-3 text-ink font-medium hover:text-navy transition-colors"
            >
              <span className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center">
                <Mail size={18} className="text-navy" />
              </span>
              hello@odhni.com
            </a>
          </div>
        </div>
        <form className="bg-paper rounded-2xl border border-ink/10 p-8 flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <input
            type="text"
            placeholder="Your name"
            className="bg-paper-dim border border-ink/15 rounded-lg px-4 py-3 text-ink placeholder:text-ink/40 outline-none focus:border-navy"
          />
          <input
            type="email"
            placeholder="Email or WhatsApp number"
            className="bg-paper-dim border border-ink/15 rounded-lg px-4 py-3 text-ink placeholder:text-ink/40 outline-none focus:border-navy"
          />
          <textarea
            placeholder="Tell us about the occasion, fabric, or design you have in mind"
            rows={4}
            className="bg-paper-dim border border-ink/15 rounded-lg px-4 py-3 text-ink placeholder:text-ink/40 outline-none focus:border-navy resize-none"
          />
          <button
            type="submit"
            className="bg-navy hover:bg-navy-deep text-paper font-semibold rounded-full py-3 transition-colors cursor-pointer"
          >
            Send message
          </button>
        </form>
      </div>
    </section>
  );
}
