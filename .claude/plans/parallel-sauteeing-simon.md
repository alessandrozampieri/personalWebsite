# Piano: Sezione Download CV nella Home

## Context
L'utente vuole aggiungere una nuova sezione nella home page ispirata al tema Jane, con:
- Badge circolare rotante "DOWNLOAD YOUR CV" sovrapposto a una foto
- Tre pilastri di valore (Excellence, Speed, Responsiveness) nella colonna sinistra
- Due stat box dockati in basso alla foto (Years of experience, Projects completed)

## File da modificare

| File | Operazione |
|---|---|
| `src/components/sections/CVSection.tsx` | **Creare** (nuovo componente) |
| `src/app/(pages)/page.tsx` | **Modificare** (import + render, fix nested `<main>`) |

## Implementazione

### 1. `CVSection.tsx` — struttura

```
"use client"

CVSection (motion.section — whileInView fade-in)
├── Left column
│   ├── PILLARS.map → icon badge + title + description
│   └── Tagline curva (SVG textPath su arco)
└── Right column
    ├── Image (developer-ai-1.png)
    ├── Rotating badge (absolute top-5 right-5)
    │   ├── motion.div rotate:360 infinito → SVG textPath "DOWNLOAD · YOUR CV ·"
    │   └── Static Download icon (absolute inset-0, pointer-events-none)
    └── Stats bar (absolute bottom-0, flex, bg-zinc-950/90)
        └── STATS.map → value + label
```

### 2. Badge circolare — SVG textPath trick

```
const C = 60; // BADGE_SIZE / 2
const R = 46;
const path = `M ${C},${C} m -${R},0 a ${R},${R} 0 1,1 0,0.001 z`
```
- `0.001` evita il collasso dell'arco a zero
- `motion.div` con `animate={{ rotate: 360 }}` e `transition={{ duration: 10, ease: "linear", repeat: Infinity }}`
- L'icona Download è in un layer separato non rotante

### 3. Icone (lucide-react)

| Pilastro | Icona |
|---|---|
| Excellence | `Star` |
| Speed | `Zap` |
| Responsiveness | `MessageCircle` |
| Badge center | `Download` |

Tutti `size={16} strokeWidth={1.5}` nei badge, `size={20}` per il badge CV.

### 4. Modifiche a `page.tsx`

- Cambiare `<main>` in `<div className="space-y-16 sm:space-y-20 md:space-y-24">` (fix HTML invalido: `layout.tsx` ha già `<main>`)
- Aggiungere `import CVSection from "@/components/sections/CVSection"`
- Aggiungere `<CVSection />` dopo l'hero

### 5. Palette e classi chiave

- Pillar icon badge: `w-9 h-9 rounded-full bg-zinc-100`
- Right column card: `rounded-3xl overflow-hidden shadow-[0_20px_40px_-12px_rgba(0,0,0,0.25)]`
- Stats bar: `absolute bottom-0 flex`, celle con `bg-zinc-950/90 backdrop-blur-sm first:rounded-bl-3xl last:rounded-br-3xl`
- Badge `<a>`: `w-[120px] h-[120px] rounded-full bg-white border border-zinc-200 shadow-md`
- Sezione: `whileInView={{ opacity: 1, y: 0 }} initial={{ opacity: 0, y: -8 }} viewport={{ once: true }}`

### Note

- Il file `/public/cv.pdf` non esiste ancora — il link è già cablato ma non serve aggiungere il PDF ora
- L'`id="cvBadgePath"` è sicuro per istanza singola; se diventa riutilizzabile, usare `useId()`
- Immagine: `developer-ai-1.png` (l'hero usa già `developer-ai-2.png`)

## Verifica

1. `npm run dev` e aprire `localhost:3000`
2. Scrollare sotto l'hero → la sezione fa fade-in
3. Il badge ruota lentamente (10s/giro)
4. Clic sul badge → download di `/cv.pdf` (404 atteso, comportamento corretto)
5. `npm run build` → nessun errore TypeScript/ESLint
