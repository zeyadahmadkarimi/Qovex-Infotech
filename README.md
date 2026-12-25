# QOVEX INFOTECH — Angular Website

A component-based Angular implementation of the uploaded QOVEX INFOTECH reference design.

## Stack
- Angular 20 Standalone Components
- Angular Router
- TypeScript
- SCSS
- lucide-angular dependency included for future icon usage

## Run locally
1. Install Node.js (LTS) and npm.
2. Extract this folder.
3. Open a terminal in the project directory.
4. Run:

```bash
npm install
npm start
```

The app opens at `http://localhost:4200`.

## Build
```bash
npm run build
```

## Component structure
- `shared/components/navbar` — responsive navigation and service dropdown
- `shared/components/footer` — corporate footer
- `shared/components/inquiry-modal` — reusable consultation modal
- `shared/components/section-heading` — reusable section heading
- `features/home` — landing page, hero, services, delivery model, industries and CTA
- `features/pricing` — category tabs and six selectable pricing cards per category
- `features/products` — Integro product page
- `core/services/inquiry.service.ts` — shared modal state

## Important integration notes
The inquiry form is currently a frontend demonstration. It does not send email or save leads. Connect it to your ASP.NET Core Web API or a mail service before production.
Hosting, domain, cloud, database, API, email/SMS and software licence costs are client-paid third-party costs, as described in the supplied reference policy.
