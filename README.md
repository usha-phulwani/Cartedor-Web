# Carte D'Or Café Scoops — Café Website

A responsive, multilingual business website for Gelateria Carte D'Or Café Scoops in Puerto del Carmen, Lanzarote. The site gives customers a digital introduction to the café, its menu, specialties and contact information.

**[Visit the published website](https://scoopswebsite.lanzarote.workers.dev/)**

## Screenshots

![Carte D’Or Café Scoops website — screenshot 1](./carteweb-screenshot.png)

![Carte D’Or Café Scoops website — screenshot 2](./carteweb-screenshot2.png)

![Carte D’Or Café Scoops website — screenshot 3](./carteweb-screenshot3.png)

## Project overview

This independent application project combines a branded customer-facing website with interactive menu browsing, localized content, and multimedia product presentation. It complements the separate [ScoopsMenu digital menu project](https://github.com/usha-phulwani/ScoopsMenu).

## Features

- **Multilingual experience:** English, Spanish, German and French; automatically identifies supported browser languages and remembers the selected language.
- **Interactive menu:** Tabbed categories, item search, descriptions, prices and extras.
- **Product showcases:** Animated product carousel and featured drinks and desserts.
- **Multimedia content:** Waffle preparation video, photo slideshow and testimonial presentation.
- **Business information:** Location, opening hours, amenities and contact options.
- **Responsive UI:** Mobile-friendly navigation and reusable components.

## Technical implementation

| Area | Technology |
| --- | --- |
| Frontend | React, TypeScript |
| Development and build | Vite |
| Styling | Tailwind CSS, CSS |
| UI and animation | Lucide React, Motion, CSS animations |
| Localization | React Context, typed translations, browser localStorage |
| Content | Structured TypeScript data and local image/video assets |
| Hosting | Cloudflare Workers (published website URL) |

The application separates UI components, language state, translation data and media assets. Content is rendered on the client; the repository includes a Supabase dependency, but the reviewed website components do not establish an integrated backend or database. The site is a business presentation and menu-browsing experience, not a fully integrated ordering or checkout system.

## Run locally

Prerequisite: Node.js and npm.

```bash
git clone https://github.com/usha-phulwani/Cartedor-Web.git
cd Cartedor-Web
npm ci
npm run dev
```

Open the URL printed by Vite (default port 3000).

### Build and checks

```bash
npm run build
npm run preview
npm run typecheck
npm run lint
```

The build produces a static site in `dist/`.

## Repository structure

```text
src/App.tsx          Page composition
src/components/     Navigation, product showcases, menu, video, location and footer
src/context/        Shared language selection and translation context
src/data/           Menu, showcase and translation content
src/hooks/          Language access and reveal effects
public/resources/   Website images and video assets
vite.config.ts      Build configuration
```

## Maintenance

Update the matching localized content in `src/data/translations.ts` and relevant menu or showcase data, verify that referenced media assets exist, and check the responsive layout and all four language options before deployment.

## Related project

[ScoopsMenu](https://github.com/usha-phulwani/ScoopsMenu) — a separate QR-enabled multilingual digital menu.

