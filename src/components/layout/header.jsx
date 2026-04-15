// components/layout/Header.jsx

import Image from "next/image";
import DesktopNav from "@/components/layout/desktopNav";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 bg-primary shadow-md">
      {/* Left: Logo */}
      <div className="flex items-center gap-3">
        <Image
          src="/img/nurtwLogo.png"
          alt="NURTW Lagos Logo"
          width={40}
          height={40}
          className="w-auto h-auto"
        />
        <div className="flex flex-col leading-tight">
          <span className="font-bold text-text-inverse">NURTW</span>
          <span className="text-[10px] uppercase tracking-wider text-text-inverse/70">
            Lagos State
          </span>
        </div>
      </div>

      {/* Right: DesktopNav */}
      <DesktopNav />
    </header>
  );
}
