# Kabi Test

This is a small Next.js product listing project. It uses the App Router, TypeScript, Sass modules, static assets from `public/`, and product data stored in `data/data.ts`.

## Requirements

- Node.js and npm
- The project dependencies from `package.json`:
  - Next.js 16.2.6
  - React 19.2.4
  - React DOM 19.2.4
  - TypeScript, Sass, and React/Node type definitions for development

## Install dependencies

From the project root, run:

```bash
npm install
```

## Run in development

Start the development server:

```bash
npm run dev
```

Open the app at:

```text
http://localhost:3000
```

The home page shows the logo, menu, and product list. Product detail pages are available under routes such as `/izdelek/izdelek-1`.

## Build and run for production

Create a production build:

```bash
npm run build
```

Start the production server:

```bash
npm run start
```

The production app also runs on `http://localhost:3000` by default.

## Project structure

```text
app/                       Next.js App Router pages, layout, and global styles
app/page.tsx               Home page
app/izdelek/[slug]/        Dynamic product detail page
components/                Reusable React components and Sass modules
data/data.ts               Product list and product lookup helper
public/                    Static assets such as logo, product image, and fonts
types/                     Shared TypeScript types
package.json               Scripts and dependencies
```

## Editing products

Product content is defined in `data/data.ts`. To add or update a product, edit the objects in the `products` array.

Each product currently includes:

- `id`
- `path`
- `title`
- `subtitle`
- `description`

The product detail route uses the `path` value to find a matching product. For example, a product with `path: '/izdelek-1'` is displayed at `/izdelek/izdelek-1`.

## Editing styles and assets

- Global CSS is in `app/globals.css`.
- Page-specific styles are in files such as `app/page.module.scss` and `app/izdelek/[slug]/page.module.scss`.
- Component styles are in `components/*.module.scss`.
- Static images and fonts are served from `public/`. For example, `/logo.png` maps to `public/logo.png`.
