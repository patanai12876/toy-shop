# Playora

A responsive toy-store homepage demo built with Next.js App Router, React and TypeScript.

## Run locally

Install Node.js 20.9 or newer, then run these commands in this folder.

```bash
npm install
npm run dev
```

Open http://localhost:3000.

For a production build, run `npm run build` followed by `npm start`.

The source passed TypeScript checking in the authoring environment. The production build could not be verified there because the Windows SWC compiler failed to load. A fresh `npm install` on your machine should install the platform-specific compiler.

## Demo details

- Product data is in `src/lib/products.ts`.
- Homepage components are in `src/components`.
- Styles are in `src/app/globals.css`.
- Original toy illustrations are in `src/lib/toy-art.js`.
- Cart and wishlist are saved in browser local storage.
- WhatsApp opens a prefilled message with a contact chooser. Configure the real business number before production use.
- Prices, delivery offers and product age labels are illustrative and should be verified before launch.
