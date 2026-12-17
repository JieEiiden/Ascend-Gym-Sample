# Ascend Gym Sample

A sample website by Jiemotion, a website business. Ascend Fitness, its clubs, prices, offers, address and contact details are examples.

Nothing visitors type is sent or saved. The trial, registration and payment pages are a demo that runs in the browser tab.

Built with [Astro](https://astro.build), in English (`/`) and Indonesian (`/id/`).

## Run it

```
npm install
npm run dev
```

`npm run build` puts the finished site in `dist/`.

## Where things are

- `src/data/site.ts`: prices, clubs, hours, address and offers
- `src/i18n/`: all the text in both languages
- `src/components/Building.astro`: the building drawing
- `vercel.json`: security headers

Every push to `main` is deployed by Vercel.

Live: https://ascend-gym-sample.vercel.app
