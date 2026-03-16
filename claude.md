CLAUDE.md - Personal Portfolio "Craftsman Edition"

1. Project Overview
Sito web personale e portfolio professionale.
Obiettivo: Estetica minimale (stile Jane/Apple), tipografia eccelsa, caricamento istantaneo e gestione contenuti tramite Markdown.

2. Tech Stack & Libraries
Framework: Next.js 14+ (App Router) + TypeScript.

Styling: Tailwind CSS (Focus su spaziature e gerarchia tipografica).

Icons: lucide-react (Stile sottile, spessore 1.5px).

Animations: framer-motion (Micro-interazioni fluide al caricamento).

Content: Markdown/MDX per post e progetti (struttura file locale).

Deployment: Vercel.

3. Architecture & Design Patterns
Directory Structure: Organizzare per src/components/ui (elementi base) e src/components/sections (Hero, Projects, Blog).

Content Management: I progetti devono essere definiti in file .md separati. Creare un utility src/lib/projects.ts per leggere e ordinare i file.

Image Optimization: Usare sempre next/image con placeholder "blur" per evitare layout shift.

Typography First: La gerarchia visiva deve essere guidata dalla dimensione e dal peso del font, non da bordi o colori accesi.

4. UI/UX Rules (Inspired by Meteo Pro & Jane)
Palette: Sfondo soft-50 (#f9fafb), testo principale zinc-900, testo secondario zinc-500.

Borders & Shadows: Bordi sottili border-zinc-100 e ombre quasi impercettibili (shadow-sm).

Layout: Contenitore principale limitato a max-w-3xl o max-w-2xl per una leggibilità da editoriale.

Transitions: Ogni navigazione tra pagine deve avere un fade-in leggero (0.3s).

5. Development Commands
npx create-next-app@latest . (Setup iniziale se cartella vuota).

npm install framer-motion lucide-react clsx tailwind-merge (Utility fondamentali).

npm run dev (Sviluppo locale).

6. AI Instructions (Steve Kinney Method)
Plan First: Ogni nuova sezione deve essere preceduta da una fase di "Vibing/Planning" in cui Cursor descrive la struttura dei componenti.

Component Purity: I componenti UI devono essere il più possibile atomici. Se una sezione diventa complessa, scomponila.

Context Preservation: Non inquinare la memoria dell'agente. Se si lavora sul Blog, non caricare i file del componente Projects a meno che non sia necessario.

Accessibility: Assicurarsi che ogni elemento interattivo sia accessibile da tastiera e abbia i tag ARIA corretti.
