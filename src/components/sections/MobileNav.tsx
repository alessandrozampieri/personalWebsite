"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/chi-sono", label: "Chi sono" },
  { href: "/lavori", label: "Lavori" },
  { href: "/blog", label: "Blog" },
  { href: "/contatti", label: "Contatti" },
];

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/20 z-40"
            aria-hidden="true"
          />

          {/* Drawer sidebar da sinistra */}
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: 0 }}
            exit={{ x: "-100%" }}
            transition={{ type: "spring", stiffness: 400, damping: 40 }}
            className="fixed left-0 top-0 h-screen w-64 bg-white z-50 shadow-lg"
            role="navigation"
            aria-label="Menu principale mobile"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 text-zinc-900 hover:text-zinc-600 transition-colors"
              aria-label="Chiudi menu"
            >
              <X size={24} />
            </button>

            {/* Link list */}
            <ul className="flex flex-col gap-0 pt-16 px-6" role="list">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href;
                return (
                  <li key={link.href} role="listitem">
                    <Link
                      href={link.href}
                      onClick={onClose}
                      className={`block py-4 text-lg font-medium transition-colors ${
                        isActive
                          ? "text-zinc-900 font-semibold border-b-2 border-zinc-900"
                          : "text-zinc-600 hover:text-zinc-900"
                      }`}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
