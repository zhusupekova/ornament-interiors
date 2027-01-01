# Ornament

Interior design studio with a service catalog, project stages and a consultation dialog.

[Live demo](https://zhusupekova.github.io/Ornament/) · [Portfolio](https://sezim-zhusupekova.ai.studio/) · [Browser test](tests/preview.test.mjs) · [CI](https://github.com/zhusupekova/ornament-interiors/actions/workflows/verify.yml)

![Ornament — portfolio preview](docs/preview.webp)

## Walkthrough

Browse the service categories and follow the project timeline. Open the consultation dialog to inspect its local form state and confirmation step.

## Where to start

| Source | What to look for |
| --- | --- |
| [`src/components/ServicesSection.tsx`](src/components/ServicesSection.tsx) | Data-driven interior service cards |
| [`src/components/ConsultationModal.tsx`](src/components/ConsultationModal.tsx) | Consultation fields and modal state |

## Run locally

Use Node.js 22.13+ and npm.

```sh
npm ci
npm run dev
```

## Verify

The smoke test opens the local app in Chrome at 1280 and 390 CSS pixels. It blocks external requests and checks the main interface and uncaught browser errors.

```sh
npm run typecheck
npm run build
npm test
```

---

Portfolio edition by [Sezim Zhusupekova](https://github.com/zhusupekova). Demo content and sample interactions only. Brand names belong to their respective owners.
