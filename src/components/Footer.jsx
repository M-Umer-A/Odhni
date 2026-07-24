export default function Footer() {
  return (
    <footer className="bg-ink border-t border-paper/10 py-10 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4">
        <span className="font-display text-paper text-xl">
          Odhni<span className="text-brass-light">.</span>
        </span>
        <p className="text-paper/40 text-xs text-center">
          Handcrafted in Karachi · Shipped worldwide · © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
