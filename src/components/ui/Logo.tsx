import React from "react";

export default function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        className="w-8 h-8 text-zinc-900 flex-shrink-0"
      >
        {/* Linee di connessione — disegnate prima, restano sotto i cerchi */}
        <g stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
          <line x1="8" y1="6" x2="4" y2="12" />
          <line x1="4" y1="12" x2="8" y2="18" />
          <line x1="8" y1="18" x2="16" y2="18" />
          <line x1="16" y1="18" x2="12" y2="12" />
          <line x1="12" y1="12" x2="8" y2="6" />
          <line x1="12" y1="12" x2="16" y2="6" />
        </g>

        {/* Nodi — fill usa il colore di sfondo del sito per "bucare" le linee */}
        <g fill="var(--background)" stroke="currentColor" strokeWidth="2.5">
          <circle cx="8" cy="6" r="2.5" />
          <circle cx="4" cy="12" r="2.5" />
          <circle cx="8" cy="18" r="2.5" />
          <circle cx="16" cy="18" r="2.5" />
          <circle cx="12" cy="12" r="2.5" />
          <circle cx="16" cy="6" r="2.5" />
        </g>
      </svg>

      <span className="text-xl sm:text-2xl font-black tracking-widest text-zinc-900 uppercase">
        ALESSANDRO Z.
      </span>
    </div>
  );
}
