"use client";

import Image from "next/image";
import { useState } from "react";
import navLogoOne from "@/public/images/Jyqd3kJvvwuIl3dRRCbEZ84o.png";

const links = [
  { label: "Product", href: "#" },
  { label: "Use Cases", href: "#" },
  { label: "Templates", href: "#" },
  { label: "Resources", href: "#" },
  { label: "Pricing", href: "#" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  const [showBanner, setShowBanner] = useState(true);

  return (
    <div className="fixed top-0 left-0 right-0 z-50">
      {/* Announcement Banner */}
      {showBanner && (
        <div className="bg-lavender text-ink py-2.5 px-4 flex items-center justify-center relative font-medium text-[13px] md:text-sm">
          <a href="#" className="hover:opacity-80 transition-opacity flex items-center gap-1 text-center">
            <strong>Introducing Pitch Agent:</strong> Generate on-brand presentations in seconds with AI. <strong>See what&apos;s new</strong>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="ml-0.5">
              <path d="M3.33331 8H12.6666M12.6666 8L8.66665 4M12.6666 8L8.66665 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <button 
            onClick={() => setShowBanner(false)}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-black/5 rounded transition-colors"
            aria-label="Close announcement"
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M4 12L12 4M4 4L12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      )}

      {/* Main Navigation */}
      <nav className={`px-4 transition-all duration-300 ${showBanner ? 'pt-3' : 'pt-4'}`}>
      <div className="max-w-container mx-auto flex items-center justify-between rounded-full bg-transparent">
        <div className="flex items-center gap-10">
          <a href="/" className="flex items-center gap-2 text-white font-bold text-xl">
            <Image
              src={navLogoOne}
              alt=""
              width={28}
              height={28}
              className="rounded-md"
              priority
            />
            Pitch
          </a>
          <div className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-white/90 text-sm font-medium hover:text-white transition-colors"
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hidden md:flex items-center gap-3">
          <a href="https://app.pitch.com/?login=true" className="btn-primary !py-2.5">
            Log in
          </a>
          <a href="https://app.pitch.com/?signup" className="btn-secondary !py-2.5">
            Sign up
          </a>
        </div>

        <button
          className="md:hidden text-white"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
            <path d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        </button>
      </div>

      {open && (
        <div className="md:hidden mt-3 mx-auto max-w-container bg-ultraviolet/95 backdrop-blur rounded-2xl p-6 flex flex-col gap-4">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="text-white text-base font-medium">
              {l.label}
            </a>
          ))}
          <div className="flex gap-3 mt-2">
            <a href="https://app.pitch.com/?login=true" className="btn-primary flex-1 justify-center">
              Log in
            </a>
            <a href="https://app.pitch.com/?signup" className="btn-secondary flex-1 justify-center">
              Sign up
            </a>
          </div>
        </div>
      )}
      </nav>
    </div>
  );
}
