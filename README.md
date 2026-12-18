# Media Phenomenon: Personal Websites

A multi-page Next.js website (2021) presenting a written study of personal websites as a media phenomenon: how they evolved and why they matter for college students and recent graduates entering the job market.

Live site: https://media-phenomenon-web.vercel.app/

## Pages

- `/` - Title page with a "Click To Get Started" button
- `/Main` - Introduction and thesis
- `/Evolution` - Evolution of personal websites, with example screenshots
- `/JobMarket` - Personal websites and the job market
- `/CaseStudy` - Case study comparing a personal website with a LinkedIn profile
- `/Bibliography` - Sources cited

Each page has breadcrumb navigation and a button to the next section.

## Tech stack

- Next.js 10, React 17
- Material-UI v4 (`@material-ui/core`, `@material-ui/lab`, `@material-ui/icons`)
- CSS Modules
- Hosted on Vercel

## Run locally

```bash
npm install
npm run dev      # development server on http://localhost:3000
npm run build    # production build
npm start        # serve the production build
```

## Project structure

```
pages/
  index.jsx, Main.jsx, Evolution.jsx, JobMarket.jsx,
  CaseStudy.jsx, Bibliography.jsx   One file per page
  app.module.css                    Shared styles
public/                             Favicon and static assets
```
