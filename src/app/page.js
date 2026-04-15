// src/app/page.js

import HeroSection from "@/components/home/heroSection";
import EventsSection from "@/components/home/eventsSection";
import { featuredNews } from "@/components/data/hero";
import { upcomingEvents } from "@/components/data/events";

const events = [
  /* your events array */
];

export default function Home() {
  return (
    <main className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
      {/* Hero moves to the left (8 cols) */}
      <div className="lg:col-span-8">
        <HeroSection news={featuredNews} />
      </div>

      {/* Events move to the right (4 cols) */}
      <div className="lg:col-span-4">
        <EventsSection events={upcomingEvents} />
      </div>
    </main>
  );
}
