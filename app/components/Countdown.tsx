"use client";

import { useEffect, useState } from "react";

const UNITS = [
  { key: "days", label: "يوم" },
  { key: "hours", label: "ساعة" },
  { key: "minutes", label: "دقيقة" },
  { key: "seconds", label: "ثانية" },
] as const;

function remaining(target: number) {
  const ms = Math.max(0, target - Date.now());
  const total = Math.floor(ms / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor(total / 3600) % 24,
    minutes: Math.floor(total / 60) % 60,
    seconds: total % 60,
  };
}

export function Countdown({ startsAt }: { startsAt: string }) {
  const target = new Date(startsAt).getTime();
  // Null until mounted: the server has no idea what time it is for this guest.
  const [left, setLeft] = useState<ReturnType<typeof remaining> | null>(null);

  useEffect(() => {
    setLeft(remaining(target));
    const id = setInterval(() => setLeft(remaining(target)), 1000);
    return () => clearInterval(id);
  }, [target]);

  return (
    <div className="countdown" role="timer" aria-live="off">
      {UNITS.map((unit) => (
        <div className="count-unit" key={unit.key}>
          <div className="count-value">
            {left ? String(left[unit.key]).padStart(2, "0") : "––"}
          </div>
          <div className="count-label">{unit.label}</div>
        </div>
      ))}
    </div>
  );
}
