# Salon Alexia

Varianta finala a site-ului Salon Alexia pentru Next.js si Vercel.

## Rulare locala

```bash
pnpm install
pnpm dev
```

Site-ul porneste implicit pe `http://127.0.0.1:3000`.

## Build pentru productie

```bash
pnpm build
```

## Deploy pe Vercel

1. Incarca folderul acesta intr-un repository GitHub.
2. In Vercel, alege repository-ul.
3. Framework Preset: `Next.js`.
4. Install Command: `pnpm install`.
5. Build Command: `pnpm build`.
6. Output Directory: lasa gol, Vercel detecteaza automat Next.js.

Nu urca `node_modules`, `.next` sau `out`. Sunt generate automat.
