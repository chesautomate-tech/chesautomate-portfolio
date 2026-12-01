import { useEffect, useState } from 'react';
import type { LucideIcon } from 'lucide-react';
import './proof-feed.css';

export type ProofFeedItem = {
  icon: LucideIcon;
  tone: 'sky' | 'sand' | 'sage' | 'lavender' | 'rose' | 'copper';
  label: string;
  text: string;
};

// Hero results shown like automation alerts: a new one slides in at the top every few seconds.
// Pauses while hovered or focused. With Reduce Motion on, all results show as a still list.
// Screen readers get the full list once instead of the moving copy.
export default function ProofFeed({ items }: { items: ProofFeedItem[] }) {
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setStill(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (still || paused) return;
    const timer = window.setInterval(() => setStep(current => current + 1), 3600);
    return () => window.clearInterval(timer);
  }, [still, paused]);

  const count = items.length;
  // Newest first. The third entry is the one sliding out at the bottom.
  const shown = still ? items : [0, 1, 2].map(offset => items[(((step - offset) % count) + count) % count]);

  return (
    <div
      className="proof-feed"
      data-still={still ? 'true' : undefined}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <span className="proof-feed-note">Tested results</span>
      <ul className="proof-feed-sr">
        {items.map(item => <li key={item.label}>{item.label}: {item.text}</li>)}
      </ul>
      <div className="proof-feed-window" aria-hidden="true">
        <ul key={still ? 'still' : step} className="proof-feed-list">
          {shown.map((item, position) => {
            const Icon = item.icon;
            return (
              <li key={position} className="proof-feed-item" data-tone={item.tone}>
                <span className="proof-feed-icon"><Icon aria-hidden="true" /></span>
                <span className="proof-feed-copy"><strong>{item.label}</strong><span>{item.text}</span></span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
