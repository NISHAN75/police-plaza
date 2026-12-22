# Police Plaza

Responsive React + Vite foundation for the Police Plaza commercial real estate
and shopping complex website. The project uses React Router in declarative
mode and Tailwind CSS v3.

## Development

```bash
pnpm install
pnpm dev
```

## Production build

```bash
pnpm build
pnpm preview
```

## Project structure

- `src/components/ui` — reusable buttons, headings, hero, CTA, and container
- `src/components/layout` — navigation and footer
- `src/layouts` — shared route layout and scroll restoration
- `src/data/siteData.js` — shared navigation and contact information
- `public/images` — placeholder building imagery

Theme colors, fonts, and the gold button gradient are defined in
`tailwind.config.js` and `src/index.css`.
