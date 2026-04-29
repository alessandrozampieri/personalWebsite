# Piano Responsive Design Mobile & Tablet - Personal Website

## Context

Il sito personale (Next.js + Tailwind v4) non è ottimizzato per dispositivi mobili e tablet. Attualmente:
- La Navbar mostra tutti i link su mobile senza hamburger menu → link schiacciati
- Il contenuto hero non è centrato correttamente su schermi piccoli
- Padding e gap fissi non si adattano ai breakpoint
- Font size h1 rimane 48px anche su mobile (troppo grande)
- Immagine hero occupa spazio prezioso su mobile senza ottimizzazione

**Obiettivo**: Implementare un responsive design completo che migliori UX su mobile (320px+) e tablet, mantenendo l'estetica minimale.

---

## Approccio Scelto

### Strategy per Breakpoint:
- **Mobile (sm: <640px)**: Hamburger menu, immagine hero ridotta, font h1 36px, padding ridotto
- **Tablet (md: 768px+)**: Nav desktop completa, immagine hero 50% ridotta ma visibile, font h1 48px
- **Desktop (lg: 1024px+)**: Layout attuale, immagine hero full-size, font h1 60px

### Mobile-first Approach:
- Stili base per mobile
- Breakpoint `sm:` per ottimizzazioni a 640px
- Breakpoint `md:` per tablet a 768px+
- Breakpoint `lg:` per desktop a 1024px+

---

## File da Modificare/Creare

### 1. `src/app/layout.tsx` — Padding e Spacing Responsivo
**Modifiche**:
- Padding orizzontale: da `px-6` → `px-4 sm:px-6 lg:px-8`
- Padding verticale main: da `py-12` → `py-8 sm:py-10 md:py-12 lg:py-16`

**Rationale**: Spazio ridotto su mobile (px-4 = 16px), standard su tablet/desktop.

---

### 2. `src/components/sections/Navbar.tsx` — Hamburger Menu
**Modifiche**:
- Aggiungere state `isOpen` (useState) per gestire menu mobile
- Navbar con layout flex che differenzia su breakpoint:
  ```
  - md:hidden: solo Logo + Hamburger button visibili
  - hidden md:flex: nav desktop (solo da md in su)
  ```
- Importare `Menu` e `X` da lucide-react per icone hamburger
- Hamburger button con aria-label e aria-expanded per accessibility

**Struttura**:
```tsx
<motion.header>
  <nav className="flex items-center justify-between">
    <Logo />
    {/* Hamburger button — visibile solo su sm */}
    <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} aria-label="Apri menu">
      {isOpen ? <X size={24} /> : <Menu size={24} />}
    </button>
    {/* Nav desktop — nascosta su sm */}
    <ul className="hidden md:flex items-center gap-8">
      {NAV_LINKS.map(...)}
    </ul>
  </nav>
  {/* Mobile nav drawer — condizionato a isOpen */}
  {isOpen && <MobileNav isOpen={isOpen} onClose={() => setIsOpen(false)} />}
</motion.header>
```

---

### 3. `src/components/sections/MobileNav.tsx` — Nuovo Componente
**Ubicazione**: `src/components/sections/MobileNav.tsx`

**Funzionalità**:
- Sidebar drawer che scivola da sinistra (animate con framer-motion)
- Overlay semi-trasparente (`bg-black/20`) chiudibile al click
- Link stacked verticalmente con hover effect
- Icona X per chiudere
- Smooth animation (enter/exit)
- Accessibility: `role="navigation"`, aria-label

**Struttura**:
```tsx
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
              className="absolute top-6 right-6 p-2"
              aria-label="Chiudi menu"
            >
              <X size={24} className="text-zinc-900" />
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
                          ? "text-zinc-900 font-semibold"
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
```

---

### 4. `src/app/(pages)/page.tsx` — Hero Section Responsivo
**Modifiche**:
- Grid: da `grid md:grid-cols-2` → `grid grid-cols-1 md:grid-cols-2` (esplicito 1 colonna su mobile)
- Gap responsivo: da `gap-12` → `gap-8 sm:gap-10 md:gap-12`
- H1 font size: da `text-5xl md:text-6xl` → `text-4xl sm:text-5xl md:text-6xl`
- Heading container: aggiungere `space-y-4 sm:space-y-5 md:space-y-6`
- Immagine hero:
  - Contenitore div con `max-h-80 sm:max-h-96 md:max-h-none` (ridotta su mobile)
  - Mantieni immagine visibile ma con height limitato su sm
  - Da `md` in su: altezza full
- Paragrafo: aggiungere responsive text-base e padding

**Struttura aggiornata**:
```tsx
<div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-stretch">
  {/* Left column: text */}
  <div className="space-y-4 sm:space-y-5 md:space-y-6 flex flex-col justify-center">
    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold">
      {/* title con SVG underline */}
    </h1>
    <p className="text-base sm:text-lg text-zinc-500 max-w-lg leading-relaxed">
      {/* description */}
    </p>
    <div className="flex items-center gap-3 sm:gap-4 pt-4 flex-wrap">
      {/* Button e social icons */}
      <button className="w-full sm:w-auto bg-zinc-950 text-white px-6 py-3 rounded-full font-semibold text-sm hover:bg-zinc-800 transition-colors">
        Book a call with me
      </button>
      {/* Social icons */}
    </div>
  </div>

  {/* Right column: image */}
  <div className="max-h-80 sm:max-h-96 md:max-h-none relative rounded-3xl overflow-hidden shadow-lg">
    {/* Image con badges */}
  </div>
</div>
```

---

## Testing Checklist

**Breakpoint da testare:**
- [ ] 360px (iPhone SE)
- [ ] 475px (iPhone 15)
- [ ] 640px (tablet piccolo)
- [ ] 768px (iPad)
- [ ] 1024px (iPad Pro)
- [ ] 1440px (desktop)

**Funzionalità da verificare:**
- [ ] Hamburger menu appare solo su <640px
- [ ] Menu mobile si apre/chiude correttamente con framer-motion
- [ ] Overlay mobile menu clickable e chiude il menu
- [ ] Nav desktop nascosta su mobile, visibile da md+
- [ ] Padding coerente su tutti i breakpoint (px-4 sm:px-6 lg:px-8)
- [ ] H1 font size corretto: 36px (4xl) mobile, 48px (5xl) tablet, 60px (6xl) desktop
- [ ] Immagine hero ridotta su mobile (max-h-80), full height da md
- [ ] Button CTA full-width su mobile, auto-width da sm
- [ ] Nessun overflow orizzontale su mobile
- [ ] Animazioni smooth (hamburger icon, drawer, fade-in)
- [ ] Focus management per accessibility (quando drawer apre/chiude)
- [ ] Aria labels presenti: hamburger button, mobile nav, nav links

---

## Sequence di Implementazione

**Dipendenze**:

1. ✅ **Modifica `src/app/layout.tsx`** (base per tutto)
   - Padding responsive
   - Nessuna dipendenza

2. ✅ **Crea `src/components/sections/MobileNav.tsx`** (nuovo component)
   - Standalone, no dipendenze

3. ✅ **Modifica `src/components/sections/Navbar.tsx`**
   - Dipende da: MobileNav.tsx creato
   - Aggiungere hamburger logic

4. ✅ **Modifica `src/app/(pages)/page.tsx`**
   - Dipende da: layout.tsx responsive già pronto
   - Aggiungere font size, gap, immagine responsive

5. ✅ **Test & Refinement**
   - Verificare su vari breakpoint

---

## Tailwind Utility Classes Reference

**Breakpoint Tailwind v4 defaults:**
```
sm:  640px
md:  768px
lg:  1024px
xl:  1280px
2xl: 1536px
```

**Pattern mobile-first coerente**:
```
base styles (mobile) → sm: → md: → lg: → xl:
```

**Classi ricorrenti nel piano**:
- `md:hidden` / `hidden md:flex` per show/hide su breakpoint
- `px-4 sm:px-6 lg:px-8` per padding orizzontale responsivo
- `gap-8 sm:gap-10 md:gap-12` per spacing responsivo
- `text-4xl sm:text-5xl md:text-6xl` per font size responsivo
- `space-y-4 sm:space-y-5 md:space-y-6` per vertical spacing

---

## Accessibility Requirements

- Hamburger button: `aria-label="Apri menu"` + `aria-expanded={isOpen}`
- Mobile nav: `role="navigation"` + `aria-label="Menu principale mobile"`
- Nav links: `aria-current="page"` per link attivo
- Close button: `aria-label="Chiudi menu"`
- Overlay mobile: clickable per chiudere menu
- Tutte le liste: `role="list"` su container, `role="listitem"` su li

---

## Note Importanti

1. **Immagine hero su mobile**: Rimane visibile ma con `max-h-80 sm:max-h-96` per ridimensionamento automatico
2. **MobileNav drawer**: Sidebar da sinistra con overlay, animate con framer-motion
3. **Font size h1**: 36px mobile → 48px tablet → 60px desktop per gerarchia visiva progressiva
4. **Button CTA**: Full-width su mobile per maggior area tattile
5. **Breakpoint primario**: `md:` (768px) è il cutoff tra mobile/tablet e desktop
6. **State management**: Navbar usa `useState` per hamburger (client component già esistente)

---

## Verifica End-to-End

1. Avviare dev server: `npm run dev`
2. Testare su Chrome DevTools (device emulation):
   - Mobile 375px, 540px
   - Tablet 768px, 1024px
   - Desktop 1440px
3. Verificare hamburger menu funziona, animazioni smooth
4. Verificare font size, padding, gap su ogni breakpoint
5. Verificare image responsive
6. Usare lighthouse per performance check
7. Testare accessibility con keyboard navigation
