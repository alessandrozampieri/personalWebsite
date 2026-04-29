# Plan: Alternating Text/Image Layout on Home Page

## Context

The home page currently has two sections, both with identical column order:
- **Hero**: testo sinistra, immagine destra
- **CVSection**: contenuto (pillars) sinistra, immagine destra

L'obiettivo è alternare l'ordine per creare un ritmo visivo: la seconda sezione deve avere **immagine sinistra, contenuto destra**.

## Approccio

Modificare solo `src/components/sections/CVSection.tsx`: invertire l'ordine dei due div nel grid.

Attualmente la struttura JSX è:
```
<div grid-cols-2>
  <div>  ← pillars (sinistra)
  <div>  ← immagine (destra)
</div>
```

Dopo la modifica:
```
<div grid-cols-2>
  <div>  ← immagine (sinistra)
  <div>  ← pillars (destra)
</div>
```

### Dettagli implementativi

1. **Spostare il div dell'immagine prima del div dei pillars** nel JSX di `CVSection.tsx`
   - Il blocco immagine è alle righe ~81–140 (photo + badge rotante + stats bar)
   - Il blocco pillars è alle righe ~48–78

2. **Mobile**: con `grid-cols-1`, il primo elemento in DOM è quello visualizzato per primo. Dopo lo swap, su mobile apparirà prima l'immagine, poi i pilastri. Questo è accettabile (l'immagine funge da ancora visiva).

3. **Nessun cambio agli overlay assoluti**: i badge (CV rotante, stats bar) sono posizionati con `absolute` rispetto al container dell'immagine, quindi rimangono corretti indipendentemente dall'ordine nel grid.

## File da modificare

- `src/components/sections/CVSection.tsx` — scambiare l'ordine dei due div figli del container grid

## Verifica

1. `npm run dev` → aprire `localhost:3000`
2. Verificare che:
   - Hero: testo sinistra ✓, immagine destra ✓
   - CVSection: immagine sinistra ✓, pillars destra ✓
   - Su mobile (viewport < md): entrambe le sezioni si impilano verticalmente senza rotture
   - Gli overlay (badge CV rotante, barra stats) sono posizionati correttamente
3. `npm run build` → nessun errore TypeScript/lint
