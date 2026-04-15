// components/layout/mobileMenu.jsx

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { X, MapPin } from "lucide-react";
import { navItems } from "@/data/NavigationData";

export default function MobileMenu({ isOpen, onClose }) {
  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Escape key to close
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape" && isOpen) onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        aria-hidden="true"
        className={`
          fixed inset-0 bg-black/60 z-40 md:hidden
          transition-opacity duration-300
          ${isOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}
        `}
      />

      {/* Drawer */}
      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`
          fixed top-0 right-0 bottom-0 w-72 max-w-[85vw]
          bg-primary z-50 md:hidden
          flex flex-col
          transition-transform duration-300 ease-in-out
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-primary-light shrink-0">
          <div className="flex flex-col leading-tight">
            <span className="text-text-inverse font-bold tracking-tighter text-xl">
              NURTW
            </span>
            <span className="text-accent text-[9px] uppercase tracking-[0.3em] font-semibold -mt-0.5">
              Lagos State
            </span>
          </div>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="p-2 text-text-inverse/70 hover:text-text-inverse hover:bg-primary-light rounded-sm transition-colors duration-150"
          >
            <X size={22} />
          </button>
        </div>

        {/* Nav links */}
        <nav
          className="flex flex-col flex-1 px-4 py-6 gap-1 overflow-y-auto"
          aria-label="Mobile navigation"
        >
          {navItems.map((item) => (
            <Link
              key={item.id}
              href={item.path}
              onClick={onClose}
              className="px-4 py-3.5 rounded-[var(--radius-sm)] text-base font-medium tracking-wide text-text-inverse/85 hover:bg-primary-light hover:text-text-inverse transition-colors duration-150"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Footer — coordinates */}
        <div className="px-6 py-5 border-t border-primary-light shrink-0">
          <div className="flex items-center gap-1.5 text-xs text-text-inverse/60">
            <MapPin
              size={11}
              className="text-accent shrink-0"
              aria-hidden="true"
            />
            <span>Agege Secretariat, Lagos</span>
          </div>
          <p className="text-xs text-text-inverse/30 mt-1 font-mono">
            6.6194°N, 3.3356°E
          </p>
        </div>
      </aside>
    </>
  );
}
