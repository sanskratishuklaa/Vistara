# Vistara Advisors Website

Premium static React website for Vistara Advisors, a Chartered Accountancy firm.

## Local development

```powershell
npm install
npm run dev
```

## Production build

```powershell
npm run build
npm run preview
```

## Business content

Edit `src/data.ts` for firm details, services, industries and knowledge articles.

The following values are intentional placeholders and must be replaced only after verification:

- Firm registration number
- Founder / managing partner
- Establishment year
- Office address and working hours
- Phone number
- Official email
- Domain
- Google Maps link
- LinkedIn link
- Team qualifications and profiles

Do not publish achievements, experience claims, client names, testimonials or awards unless verified.

## Deployment

Deploy the contents of `dist/` to the selected static host. Configure the host to rewrite all application routes to `index.html`.

Before publication, replace placeholder domain values, update `public/sitemap.xml` with the final HTTPS domain, and configure canonical metadata in `index.html`.
