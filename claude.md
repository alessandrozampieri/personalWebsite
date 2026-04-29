# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 1. Project Overview

Sito web personale e portfolio professionale. Estetica minimale (stile Jane/Apple), tipografia eccelsa, caricamento istantaneo e gestione contenuti tramite Markdown.

## 2. Tech Stack

- **Framework**: Next.js 16+ (App Router) + TypeScript 5
- **Styling**: Tailwind CSS 4 with PostCSS
- **Icons**: lucide-react (peso 1.5px)
- **Animations**: framer-motion per micro-interazioni
- **React**: React 19 con React Compiler babel plugin
- **Deployment**: Vercel
- **Linting**: ESLint 9

## 3. Development Workflow

### Setup & Installation
```bash
npm install              # Installa le dipendenze
npm run dev             # Dev server (localhost:3000)
npm run build           # Build per produzione
npm start               # Esegui il build di produzione
npm run lint            # Esegui ESLint su tutti i file
```

### Path Aliases
L'alias `@/*` punta a `./src/*`. Usalo sempre per importi: `import Logo from "@/components/ui/Logo"`

### TypeScript
Strict mode è abilitato. I componenti Client devono avere `"use client"` in cima al file.

## 4. Directory Structure

```
src/
├── app/
│   ├── layout.tsx                # Root layout con Navbar e Footer
│   ├── globals.css               # Tailwind + variabili globali
│   ├── favicon.ico
│   └── (pages)/                  # Route group (non aggiunge al path)
│       ├── page.tsx              # Home (/)
│       ├── chi-sono/
│       │   └── page.tsx          # /chi-sono
│       ├── lavori/
│       │   └── page.tsx          # /lavori
│       ├── blog/
│       │   ├── page.tsx          # /blog (lista post)
│       │   └── [slug]/
│       │       └── page.tsx      # /blog/[slug]
│       └── contatti/
│           └── page.tsx          # /contatti
├── components/
│   ├── ui/                       # Componenti atomici (Button, Logo, etc)
│   └── sections/                 # Componenti di pagina (Navbar, Hero, Footer, etc)
└── lib/
    └── projects.ts               # Utility per lettura file .md/progetti
```

I **contenuti** (progetti, blog post) vanno in file .md separati nella cartella `content/` (da creare se non esiste). Lo utility `src/lib/projects.ts` dovrà leggere e ordinare questi file.

**Nota**: La cartella `(pages)` è un **route group** di Next.js (parentesi tonde). Non aggiunge nulla al path delle rotte. È usata solo per organizzare semanticamente le pagine dell'app.

## 5. Component Patterns

### Client Components
Usa `"use client"` solo quando necessario (interazioni, state, hooks come `usePathname`). Esempi: Navbar, forme interattive.

### Framer Motion
Micro-transizioni al caricamento:
```tsx
<motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }} />
```

### next/image
Sempre con `placeholder="blur"` e `priority` se above-the-fold per evitare layout shift.

### Accessibility
- Link attivi in navbar: aria-current="page"
- Bottoni: aria-label se l'etichetta non è testuale
- Nav: aria-label="Navigazione principale"
- Lista: role="list" / role="listitem"

## 6. UI/UX Rules

**Palette**: Sfondo zinc-50 (#f9fafb), testo principale zinc-900, testo secondario zinc-500.

**Borders & Shadows**: Bordi sottili (`border-zinc-100`) e ombre quasi impercettibili (`shadow-sm`).

**Layout**: Contenitore principale con `max-w-5xl` o `max-w-3xl` per leggibilità editoriale. La navbar è in `layout.tsx`, contenuto principale in `<main>`.

**Tipografia**: Gerarchia visiva guidata da dimensione e peso, non da bordi o colori accesi. Inter è il font di default.

**Transizioni**: Fade-in a 0.3s con `framer-motion` su caricamento pagine.

## 7. Content Management

I file markdown per progetti e blog post vanno organizzati come:
```
content/
├── projects/
│   ├── project-1.md
│   └── project-2.md
└── blog/
    ├── post-1.md
    └── post-2.md
```

Ogni file deve contenere frontmatter YAML con metadati (titolo, data, descrizione). L'utility `src/lib/projects.ts` dovrà parsare questi file per generare pagine e listati.

## 8. AI Instructions (Steve Kinney Method)

- **Plan First**: Ogni nuova sezione deve essere preceduta da una fase di "Planning" che descrive la struttura dei componenti.
- **Component Purity**: Componenti UI atomici e riutilizzabili. Se diventa complessa, scomponi.
- **Context Preservation**: Carica solo i file necessari per il task corrente.
- **Accessibility**: Ogni elemento interattivo deve essere accessibile da tastiera e avere tag ARIA corretti.
- **No over-engineering**: Non aggiungere feature o config che non sono richieste. Mantieni il progetto semplice e focussato.
