import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { followInternalLink } from '@/lib/navigation';
import './lets-work.css';

// Closing call to action for Home. Adapted from "Let's Work Together" on 21st.dev
// (lets-work-section.tsx): the lifting headline, the side lines and the circle arrow
// that fills on hover and bursts on click. Unlike the original, the whole block is one
// real link straight to the Book a call page (no second button), it works with the
// keyboard, and it skips the motion when Reduce Motion is on.
export default function LetsWorkTogether({ href, onBook }: { href: string; onBook: () => void }) {
  const [leaving, setLeaving] = useState(false);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Chester wanted this click at the original, slower speed: the full 0.65 s burst plays
  // before the page change starts (other links use the quick site-wide transition).
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => followInternalLink(event, () => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return onBook();
    setLeaving(true);
    timer.current = window.setTimeout(onBook, 650);
  });

  return (
    <section className="lets-work" data-leaving={leaving ? 'true' : undefined} aria-labelledby="lets-work-title">
      <span className="lets-work-status"><i aria-hidden="true" />Taking on new projects</span>
      <a className="lets-work-link" href={href} onClick={handleClick}>
        <span className="lets-work-line lets-work-line-left" aria-hidden="true" />
        <span id="lets-work-title" className="lets-work-title">
          <span className="lets-work-row"><span>Let’s work</span></span>{' '}
          <span className="lets-work-row"><span className="lets-work-accent">together</span></span>
        </span>
        <span className="lets-work-circle" aria-hidden="true"><span className="lets-work-ring" /><ArrowUpRight /></span>
        <span className="lets-work-line lets-work-line-right" aria-hidden="true" />
        <span className="lets-work-sr"> — book a free call</span>
      </a>
      <p className="lets-work-note">Have a task your team repeats every day? Book a free 30-minute call and we’ll find the first thing worth automating.</p>
    </section>
  );
}
