// src/components/home/EventsSection.jsx

import Link from "next/link";
import { MapPin, Clock } from "lucide-react";

// Helper to determine date formatting
function getDateLabel(dateStr) {
  const eventDate = new Date(dateStr);
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);

  const isSameDay = (a, b) =>
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate();

  return {
    day: eventDate.toLocaleDateString("en-NG", { day: "numeric" }),
    month: eventDate
      .toLocaleDateString("en-NG", { month: "short" })
      .toUpperCase(),
    smartLabel: isSameDay(eventDate, today)
      ? "Today"
      : isSameDay(eventDate, tomorrow)
        ? "Tomorrow"
        : null,
  };
}

export default function EventsSection({ events }) {
  if (!events || events.length === 0) return null;

  return (
    <aside aria-labelledby="events-sidebar-heading">
      {/* Header */}
      <h2
        id="events-sidebar-heading"
        className="text-base font-bold text-text-primary mb-5 border-l-4 border-accent pl-3 leading-tight"
      >
        Upcoming Events
      </h2>

      {/* Event list */}
      <div className="flex flex-col gap-3">
        {events.map((event) => {
          const { day, month, smartLabel } = getDateLabel(event.date);

          return (
            <Link
              key={event.id}
              href={event.href}
              className="group flex items-start gap-4 bg-surface rounded-[var(--radius-md)] border border-border border-l-4 border-l-primary px-4 py-3.5 hover:border-l-accent hover:shadow-md hover:-translate-y-0.5 hover:bg-primary/[0.03] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
              aria-label={`Event: ${event.title}`}
            >
              {/* Date chip */}
              <div className="shrink-0 flex flex-col items-center justify-center bg-background rounded-[var(--radius-sm)] min-w-[48px] py-2 px-1 text-center">
                {smartLabel ? (
                  <span className="text-[10px] font-black uppercase tracking-wide text-accent leading-none">
                    {smartLabel}
                  </span>
                ) : (
                  <span className="text-[10px] font-bold uppercase tracking-widest text-accent leading-none">
                    {month}
                  </span>
                )}
                <span className="text-2xl font-black text-primary leading-tight">
                  {day}
                </span>
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-sm font-semibold text-text-primary leading-snug group-hover:text-primary transition-colors line-clamp-2">
                  {event.title}
                </h3>

                <div className="flex flex-col gap-1 mt-1.5">
                  <div className="flex items-center gap-1 text-[11px] text-text-muted">
                    <Clock
                      size={11}
                      className="shrink-0 text-primary/60"
                      aria-hidden="true"
                    />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-text-muted">
                    <MapPin
                      size={11}
                      className="shrink-0 text-primary/60"
                      aria-hidden="true"
                    />
                    <span className="truncate">{event.location}</span>
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </aside>
  );
}
