"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import Logo from "@/components/ui/Logo";

const NAV_LINKS = [
  { label: "Home",      href: "/" },
  { label: "Chi sono",  href: "/chi-sono" },
  { label: "Lavori",    href: "/lavori" },
  { label: "Blog",      href: "/blog" },
  { label: "Contatti",  href: "/contatti" },
];

export default function Navbar() {
  const pathname = usePathname();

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

        {/* Destra — Link */}
        <ul className="flex items-center gap-8" role="list">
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

      </nav>
    </motion.header>
  );
}
