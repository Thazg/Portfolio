# Nguyen Tam Thang — Portfolio

A personal portfolio presenting research on Hallucination in Vision–Language Models and independently built RAG and recommendation systems.

[Live site](https://nguyentamthang.vercel.app/) · [GitHub](https://github.com/Thazg) · [LinkedIn](https://www.linkedin.com/in/thangnguyen0512/)

## Content and design

- About, Selected Projects, Research, Education with Awards, Certificates, and Technical Skills, in that order.
- Compact blue Education and lavender Awards bands, with icons inside and the original heading typography.
- Lato typography, compact 8px card corners, and a responsive layout.
- Light mode by default, with a persistent light/dark toggle and a 0.7-second diagonal curtain transition. Reduced-motion preferences and unsupported browsers switch immediately.
- Direct email and telephone links in the navigation, plus the current downloadable CV.
- Project results shown with their baselines, evaluation scope, and limitations.

The site uses Next.js App Router, React, TypeScript, Tailwind CSS, Framer Motion, and Radix-based UI components. Fonts are loaded with `next/font`; images use `next/image`.

## Featured work

| Project | Focus | Source and demo |
| --- | --- | --- |
| Enterprise Knowledge Intelligence Platform | Hybrid retrieval, cited generation, evaluation, and API serving | [GitHub](https://github.com/Thazg/knowledge-intelligence-platform) / [Live demo](https://enterprisekip.vercel.app/) |
| E-commerce Recommendation System | Temporal evaluation, candidate retrieval, learned ranking, and model artifacts | [GitHub](https://github.com/Thazg/ecommerce-recsys) / [Interactive demo](https://shoprecome.vercel.app/) |
| Nova RAG Workspace | Account-scoped document search, streaming, and source references | [GitHub](https://github.com/Thazg/NovaRAGChatBot) / [Live demo](https://novachatbot.vercel.app/) |

The fourth project card presents this portfolio using an actual interface screenshot, feature descriptions, and scope counts. Its project count comes from the visible projects, and its section count comes from the same section registry that renders the page. The theme count describes the implemented light/dark modes. The other project covers are concept artwork; linked demos show their interfaces. The shopping demo uses a browser recommendation policy, while full-model inference runs locally. KIP and Nova metrics measure offline retrieval, not answer factuality. Each project repository owns its evaluation and reproduction instructions.

When changing the introduction or navigation, refresh `public/portfolio-preview-current.jpg` from the running light-mode interface and review the Personal Portfolio card copy alongside the implementation. The same capture is used for the social preview.

## Run locally

Use Node.js 20.9 or newer and npm.

```bash
git clone https://github.com/Thazg/Portfolio.git
cd Portfolio
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). A production build needs network access to download the Google Fonts used by `next/font`.

```bash
npm run lint
npx tsc --noEmit
npm run build
npm run start
```

For a local Windows copy that shares `node_modules` through a directory junction, use `npm run dev -- --webpack` and `npm run build -- --webpack`. A normal checkout with its own dependencies can use the default commands.

## Validation

[CI](.github/workflows/ci.yml) runs separate lint and production-build jobs on Node.js 24 for pull requests and pushes to `main`.

Manual release checks cover responsive layouts at 390, 768, and 1440px; navigation and mobile-menu behavior; light/dark switching and persistence; CV delivery; and page console errors. The repository does not have an automated unit or browser test suite. No Lighthouse score or accessibility certification is claimed.

## Source guide

| Path | Responsibility |
| --- | --- |
| [`src/data/portfolio.ts`](src/data/portfolio.ts) | Biography, research, projects, education, skills, and links |
| [`src/app/page.tsx`](src/app/page.tsx) | Page section order |
| [`src/data/sections.ts`](src/data/sections.ts) | Shared page section order and portfolio section count |
| [`src/app/layout.tsx`](src/app/layout.tsx) | Fonts, theme initialization, metadata, and shared layout |
| [`src/app/globals.css`](src/app/globals.css) | Light/dark tokens, typography, and corner sizes |
| [`src/components/layout/`](src/components/layout/) | Navigation, theme toggle, and footer |
| [`src/sections/`](src/sections/) | Section components |
| [`public/Nguyen-Tam-Thang-CV.pdf`](public/Nguyen-Tam-Thang-CV.pdf) | Published CV |

The previous contact-form component and `/api/contact` route remain in the source, but the page uses email and phone links instead. Running the portfolio needs no email credentials. The unused route requires server-side `RESEND_API_KEY`, `EMAIL_ADDRESS`, and optionally `EMAIL_FROM` if it is re-enabled; never commit `.env` files or keys.

## Limitations

- Content and project links are maintained manually.
- CSS reduces animations for reduced-motion preferences; Framer Motion behavior still needs a dedicated accessibility review.
- The unused contact route has validation and a honeypot, but no application rate limiter. Email delivery was not exercised in the release review.

This repository has no `LICENSE` file. Contact the author before reusing personal assets or code.
