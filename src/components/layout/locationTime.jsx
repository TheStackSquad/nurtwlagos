// components/layout/locationTime.jsx

"use client";

import { useState, useEffect } from "react";
import { MapPin, Clock } from "lucide-react";

// NURTW Agege Secretariat — 6.6194°N, 3.3356°E
export default function LocationTime() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      const wat = new Intl.DateTimeFormat("en-NG", {
        timeZone: "Africa/Lagos",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
      setTime(wat);
    };
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="hidden md:flex items-center gap-3 text-xs text-text-muted">
      <div className="flex items-center gap-1">
        <MapPin size={11} className="text-accent shrink-0" aria-hidden="true" />
        <span>Agege, Lagos</span>
      </div>

      <span aria-hidden="true" className="text-border-strong">
        |
      </span>

      <div className="flex items-center gap-1">
        <Clock size={11} className="text-accent shrink-0" aria-hidden="true" />
        {time && (
          <time
            className="font-medium text-text-primary tabular-nums"
            aria-label={`Current Lagos time: ${time}`}
          >
            {time}
          </time>
        )}
      </div>
    </div>
  );
}
