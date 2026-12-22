# Sanjana M — Portfolio

Fullstack developer portfolio with ten projects, experience, skills, portrait, and résumé download.

## Run locally

1. Install Bun (https://bun.sh).
2. Extract this ZIP and open a terminal inside `sanjana-portfolio`.
3. Run `bun install`.
4. Run `bun run dev` and open the local address printed in the terminal.

## Commands

- `bun run dev` — development server
- `bun run test` — tests
- `bun run build` — builds the finished website into `dist/client`
- `bun run preview` — serves the finished website on your laptop, after a build

## Edit your portfolio

- Project descriptions and technologies: `src/lib/portfolio.ts`
- Page and illustrative previews: `src/routes/index.tsx`
- Colors and layout: `src/styles.css`
- Page metadata: `src/routes/__root.tsx`

## Publish on GitHub Pages

Every push to `main` tests, builds and publishes the site (`.github/workflows/deploy.yml`).

1. Create a public repository named `<your-username>.github.io`. The name matters: the site expects to be at the root of its address.
2. In the repository, open Settings > Pages and set Source to **GitHub Actions**.
3. Push this folder to `main`. The site appears at `https://<your-username>.github.io`.

Portrait and résumé are in `public`. To replace the résumé, keep the same file name.

Built with TanStack Start, React, TypeScript, and Tailwind CSS. Installing dependencies requires internet access. Remote fonts also require internet access. This is source code, not an application you can run by double-clicking an HTML file.
