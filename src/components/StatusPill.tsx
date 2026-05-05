import { useEffect, useState } from 'react';
import { currentStatus, fmt } from '@/lib/hours';

/** Live "Jetzt geöffnet · schließt um 18:00" pill in the top bar. */
export default function StatusPill() {
  const [status, setStatus] = useState(() => currentStatus());
  useEffect(() => {
    const tick = () => setStatus(currentStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const dotColor = status.open ? '#6bcf8e' : '#d97757';
  return (
    <span className="inline-flex items-center gap-2.5">
      <span
        aria-hidden="true"
        className="w-[7px] h-[7px] rounded-full pulse"
        style={{
          background: dotColor,
          boxShadow: `0 0 0 4px color-mix(in oklab, ${dotColor} 25%, transparent)`,
          animation: 'pulse 2.2s ease-in-out infinite',
        }}
      />
      <span aria-label={status.open ? 'Geöffnet' : 'Geschlossen'}>
        {status.label} · {status.detail}
      </span>
      <style>{`@keyframes pulse { 50% { box-shadow: 0 0 0 7px color-mix(in oklab, ${dotColor} 0%, transparent); } }`}</style>
    </span>
  );
}

export { fmt };
