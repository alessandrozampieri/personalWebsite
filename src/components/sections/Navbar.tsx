"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import MobileNav from "@/components/sections/MobileNav";

const NAV_LINKS = [
  { label: "Home",      href: "/" },
  { label: "Chi sono",  href: "/chi-sono" },
  { label: "Lavori",    href: "/lavori" },
  { label: "Blog",      href: "/blog" },
  { label: "Contatti",  href: "/contatti" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.header
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: "easeOut" }}
      className="py-6 border-b border-zinc-100"
    >
      <nav
        className="flex items-center justify-between"
        aria-label="Navigazione principale"
      >
        {/* Sinistra — Logo */}
        <Link
          href="/"
          className="inline-flex items-center opacity-90 hover:opacity-100 transition-opacity duration-200"
          aria-label="Torna alla homepage"
        >
          <Logo />
        </Link>

        {/* Destra — Hamburger (mobile) + Link (desktop) */}
        <div className="flex items-center gap-6">
          {/* Hamburger button — visibile solo su mobile (md:hidden) */}
          <button
            className="md:hidden p-2 text-zinc-900 hover:text-zinc-600 transition-colors"
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Chiudi menu" : "Apri menu"}
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Nav desktop — nascosta su mobile (hidden md:flex) */}
          <ul className="hidden md:flex items-center gap-8" role="list">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive = pathname === href;
              return (
                <li key={href} className="group">
                  <Link
                    href={href}
                    className={`relative whitespace-nowrap text-[15px] transition-colors duration-200 ${
                      isActive
                        ? "text-zinc-900 font-semibold"
                        : "text-zinc-600 font-medium hover:text-zinc-900"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {label}
                    <span
                      className={`absolute -bottom-1.5 left-0 h-px bg-zinc-900 transition-all duration-200 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

      </nav>

      {/* Mobile nav drawer */}
      <MobileNav isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </motion.header>
  );
}
