# Viet Xuan Nguyen — Developer Portfolio

Bilingual (VI/EN) personal developer portfolio built with React 19, TypeScript, Vite, Tailwind CSS, and Framer Motion.

## Development

```bash
# Run the portfolio dev server (default port 25444)
pnpm run dev

# Typecheck
pnpm run typecheck

# Production build
pnpm run build

# Preview production build
pnpm run serve
```

## CV

`/cv` opens the CV and `/cv?download` downloads it. `worker.js` reads it from R2, so replacing it needs no deploy:

```bash
npx wrangler r2 object put viet-xuan-portfolio-cv/cv.pdf --file <path-to-cv.pdf> --remote
```

`pnpm run dev` does not run the Worker. To try the CV links locally, run the command above with `--local` instead of `--remote`, then `pnpm run build && npx wrangler dev`.

## Structure

- `artifacts/viet-xuan-portfolio`: Frontend portfolio application
