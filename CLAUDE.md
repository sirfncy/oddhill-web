@AGENTS.md

# oddhill.se

Odd Hills webbplats i Astro, Tailwind och TypeScript. Sidorna byggs till statisk HTML. Allt innehåll ligger i repot och ändras här. Det finns inget CMS.

## Kommandon

- `npm run dev` startar sajten på http://localhost:4321
- `npm run check` typkontrollerar och validerar innehållet
- `npm run build` bygger till `dist/`

Kör `check` och `build` innan en ändring är klar, och titta på resultatet i webbläsaren i både mobil och desktop.

Varje push till `main` publicerar en förhandsvisning på https://sirfncy.github.io/oddhill-web/. Ge användaren den länken efter varje push. Förhandsvisningen har `noindex`, och formuläret kan inte skicka något därifrån. Repot är publikt, så lägg aldrig in hemligheter eller kunduppgifter.

## Var saker finns

- `src/content/`: innehållet. Fälten definieras i `src/content.config.ts`, och fel fält stoppar bygget.
  - `artiklar/<slug>/index.md`, `case/<slug>/index.md` och `old-cases/<slug>/index.md`: en mapp var med bilderna bredvid. Mappnamnet blir adressen.
  - `kompetens/<slug>.md` och `tjanster/<slug>.md`: en fil per sida.
  - `kunder.json` och `team.json`: listor. Ordningen i filen är ordningen på sajten.
- `src/pages/`: sidorna. Texterna på startsidan, tjänster, process, om oss, LIA och kontakt står i sidans egen fil. Rena textsidor, som cookies och integritetspolicy, är Markdown med `layouts/Text.astro`.
- `src/data/site.ts`: menyer, adress, sociala länkar, kontaktperson och id:n för mätning.
- `src/styles/global.css`: färger, textstorlekar och avstånd som tokens, `.prose` och `.labelled` för Markdown, och klasserna `reveal` och `drift` för rörelse.
- `src/components/`: `Intro` och `PageHero` är sidhuvuden, `Story` och `Quote` är text med person, `Card` är listkortet, `Cta` och `Contact` avslutar sidor.

## Regler

- Adresser från Webflow-sajten får inte ändras utan en 301-redirect.
- Använd skalan i `global.css` i stället för egna mått. Mellan sektioner: `section`. Mellan delar i en sektion: `part`. Inuti en del: 2, 4 eller 6. Sidmarginal: `gutter`. Hörn: `rounded-xl` på kort, `rounded-3xl` på stora ytor och knappar.
- Kalla inte ett avstånd `block` eller `inline`. Tailwind blandar ihop dem med `inline-block` och liknande.
- Bilder läggs i `src/` som original (JPG, PNG eller webp) och visas med `<Image>` från `astro:assets`. Bygget gör webp i rätt storlekar av dem. Lägg inte innehållsbilder i `public/`.
- Delningsbilden är undantaget och blir JPG, se `src/data/share.ts`.
- Informativa bilder ska ha alt-text på svenska. Dekorativa bilder, och bilder bredvid en rubrik som säger samma sak, ska ha `alt=""`.
- Sajten följer WCAG 2.2 AA: en `h1` per sida, rubriker i ordning, allt går att nå med tangentbord och fokus syns.
- Innehåll som ska växa fram vid scroll får klassen `reveal`. Rörelsen är ren CSS och stängs av när besökaren har valt mindre rörelse. Allt annat som rör sig ska också respektera `prefers-reduced-motion`, och det som rör sig längre än fem sekunder ska gå att pausa.
- Titta på rörelser i det färdiga bygget (`npm run build` och sedan `npm run preview`), inte bara i `dev`. Stilmallen komprimeras först i bygget och kan bete sig annorlunda där.
- Ändra inte kundcitat utan att fråga.
- Skriv citattecken som ”så här”.

## Lägga till innehåll

- **Artikel:** `title` och `date` är obligatoriska. `description` används som ingress, i artikellistan och som metabeskrivning, så skriv den alltid. `excerpt` ger artikellistan en egen text. Faktaruta skrivs som `<aside>` och bild med bildtext som `<figure>`, med tomma rader runt Markdown-innehållet.
- **Case:** kopiera ett befintligt i `src/content/case/`. `##` blir etiketter i vänsterkanten och `---` en linje mellan kapitlen. `order` är löpnumret, och högst visas först. `client`, `author` och `skills` pekar på poster i `kunder.json`, `team.json` och `kompetens/`.
- **Toppbild:** skriv `heroAlt` om bilden visar något som läsaren behöver veta.
- **Kund:** en post i `kunder.json` ger sidan `/kund/<id>`. Logotyperna som rullar på startsidan ligger i `src/assets/logos/` och listas i `LogoMarquee.astro`.
- **Medarbetare:** en post i `team.json` och en bild i `src/assets/team/`.

## Formulär och cookies

- Kontaktformuläret skickar JSON till adressen i `PUBLIC_CONTACT_ENDPOINT`. Lokalt tar `scripts/kontakt-lokalt.mjs` emot förfrågningarna och sparar dem i `lokala-forfragningar.txt`, som inte följer med till Git. Utan adress skickas inget, och besökaren hänvisas till mejl.
- `CookieConsent.astro` frågar innan något mäts. Google Analytics och LinkedIn laddas bara på oddhill.se och bara efter ja. Ett nytt mätskript läggs in där, och beskrivs på `/cookies`.
