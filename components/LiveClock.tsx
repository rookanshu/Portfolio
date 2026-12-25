'use client';

import { useEffect, useState } from 'react';

export default function LiveClock() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const format = () => {
      try {
        const now = new Date();
        return new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(now);
      } catch {
        return '';
      }
    };

    const initial = window.setTimeout(() => setTime(format()), 0);
    const interval = window.setInterval(() => setTime(format()), 1000);
    return () => {
      window.clearTimeout(initial);
      window.clearInterval(interval);
    };
  }, []);

  if (!time) return <span className="live-clock">IST --:--:--</span>;
  return <span className="live-clock">IST {time}</span>;
}
