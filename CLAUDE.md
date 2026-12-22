@AGENTS.md

# oddhill.se

Odd Hills webbplats i Astro, Tailwind och TypeScript. Sidorna byggs till statisk HTML. Allt innehåll ligger i repot och ändras här, inte i Webflow.

## Kommandon

- `npm run dev` startar sajten på http://localhost:4321
- `npm run check` typkontrollerar och validerar innehållet
- `npm run build` bygger till `dist/`

Kör `check` och `build` innan en ändring är klar, och titta på resultatet i webbläsaren i både mobil och desktop.

## Var saker finns

- `src/content/artiklar/<slug>/index.md`: en mapp per artikel med bilderna bredvid. Mappnamnet blir adressen `/artiklar/<slug>`. Fälten definieras i `src/content.config.ts`.
- `src/data/site.ts`: menyer, adress, sociala länkar och kontaktperson.
- `src/styles/global.css`: färger, textstorlekar och avstånd som tokens, plus `.prose` för Markdown.
- `src/pages/index.astro`: startsidan. Kundcase och kompetenser ligger som listor högst upp i filen.
- `src/components/Contact.astro`: kontaktsektionen. Formuläret skickar JSON till `PUBLIC_CONTACT_ENDPOINT`. Saknas den skickas inget, och besökaren hänvisas till mejl.

## Regler

- Adresser från Webflow-sajten får inte ändras utan en 301-redirect.
- Använd tokens från `global.css` i stället för nya färger och textstorlekar.
- Bilder läggs i `src/` och visas med `<Image>` från `astro:assets`, så att de skalas och komprimeras. Lägg inte innehållsbilder i `public/`.
- Informativa bilder ska ha alt-text på svenska. Dekorativa bilder ska ha `alt=""`.
- Sajten ska fungera med tangentbord och respektera `prefers-reduced-motion`.
- Ändra inte kundcitat utan att fråga.

## Ny artikel

Skapa `src/content/artiklar/<slug>/index.md`. `title` och `date` är obligatoriska. `description` används som ingress, i artikellistan och som metabeskrivning, så skriv den alltid. `excerpt` är valfri och ger artikellistan en egen text. Faktaruta skrivs som `<aside>` och bild med bildtext som `<figure>`, med tomma rader runt Markdown-innehållet.

## Kvar att flytta från Webflow

Tjänster, process, cases, kunder, om oss, kontakt, LIA, kompetenssidor, artikelkategorier, integritetspolicy och cookies. Menyn länkar redan till dem. `scripts/import-artiklar.mjs` visar hur artiklarna hämtades.
