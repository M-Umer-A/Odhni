import { useEffect, useRef, useState } from 'react';

// A section heading with a navy underline that draws itself in on scroll.
export default function StitchHeading({
  eyebrow,
  title,
  align = 'left',
  dark = false,
  className = '',
}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          obs.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    obs.observe(node);
    return () => obs.disconnect();
  }, []);

  const textColor = dark ? 'text-paper' : 'text-ink';
  const eyebrowColor = dark ? 'text-brass-light' : 'text-navy';
  const lineColor = dark ? '#cbaa6d' : '#1f2a44';

  return (
    <div
      ref={ref}
      className={`${align === 'center' ? 'text-center items-center' : 'items-start'} flex flex-col gap-3 ${className}`}
    >
      {eyebrow && (
        <span className={`text-xs tracking-[0.25em] uppercase font-semibold ${eyebrowColor}`}>
          {eyebrow}
        </span>
      )}
      <h2
        className={`font-display font-semibold ${textColor} text-4xl md:text-5xl leading-[1.05] relative inline-block`}
      >
        {title}
        <svg
          className="block mt-2"
          width="60"
          height="6"
          viewBox="0 0 60 6"
          fill="none"
          style={{ margin: align === 'center' ? '10px auto 0' : '10px 0 0' }}
          aria-hidden="true"
        >
          <rect
            x="0"
            y="2"
            width="60"
            height="2"
            fill={lineColor}
            style={{
              transformOrigin: align === 'center' ? '50% 50%' : '0% 50%',
              transform: visible ? 'scaleX(1)' : 'scaleX(0)',
              transition: 'transform 0.7s cubic-bezier(0.65, 0, 0.35, 1)',
            }}
          />
        </svg>
      </h2>
    </div>
  );
}
