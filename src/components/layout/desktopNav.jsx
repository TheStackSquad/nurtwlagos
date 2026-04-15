// components/layout/desktopNav.jsx

import Link from "next/link";
import { navItems } from "@/components/data/navigationData";
import LocationTime from "@/components/layout/locationTime";

export default function DesktopNav() {
  return (
    <div className="hidden md:flex items-center gap-8">
      <nav className="flex items-center gap-6 lg:gap-8">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.path}
            // Default white, hover to accent gold
            className="group relative text-sm font-semibold tracking-wide text-white transition-colors duration-200 hover:text-accent"
          >
            {item.label}
            <span className="absolute -bottom-1 left-0 h-0.5 w-0 rounded-full bg-accent transition-all duration-300 group-hover:w-full" />
          </Link>
        ))}
      </nav>

      {/* Location + time widget - Glow effect */}
      <div className="pl-4 border-l border-white/20 text-white font-medium drop-shadow-[0_0_8px_rgba(255,255,255,0.3)]">
        <LocationTime />
      </div>
    </div>
  );
}
