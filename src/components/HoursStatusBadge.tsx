import { useEffect, useState } from 'react';
import { currentStatus, type Status } from '@/lib/hours';

interface Props { initialStatus: Status; }

export default function HoursStatusBadge({ initialStatus }: Props) {
  const [status, setStatus] = useState(initialStatus);
  useEffect(() => {
    const tick = () => setStatus(currentStatus());
    tick();
    const id = window.setInterval(tick, 60_000);
    return () => window.clearInterval(id);
  }, []);

  const dot = status.open ? '#6bcf8e' : '#d97757';
  return (
    <div className="mt-10 p-7 flex items-center gap-5" style={{ border: '1px solid color-mix(in oklab, oklch(0.985 0.012 85) 15%, transparent)' }}>
      <span
        aria-hidden="true"
        className="w-3 h-3 rounded-full"
        style={{ background: dot, boxShadow: `0 0 0 6px color-mix(in oklab, ${dot} 20%, transparent)` }}
      />
      <div>
        <div className="font-mono text-[10px] uppercase" style={{ letterSpacing: '.2em', color: 'color-mix(in oklab, oklch(0.985 0.012 85) 55%, transparent)' }}>
          Aktueller Status
        </div>
        <div className="font-display text-[22px] italic mt-0.5">
          {status.open ? `${status.label} — ${status.detail}` : status.label}
        </div>
      </div>
    </div>
  );
}
