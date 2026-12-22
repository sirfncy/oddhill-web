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
- `src/data/site.ts`: menyer, adress, sociala länkar, kontaktperson och id:n för mätning. Länkarna i `nav` syns i sidhuvudet från `lg`, och på alla skärmar bakom knappen Meny.
- `src/styles/global.css`: färger, textstorlekar och avstånd som tokens, `.prose` och `.labelled` för Markdown, och klasserna `reveal` och `drift` för rörelse.
- `src/components/`: `Intro` och `PageHero` är sidhuvuden, `Story` och `Quote` är text med person, `Card` är listkortet, `LinkCard` är det vita kortet på Kunder och Tjänster, `CaseRow` är raden med ett case, `CaseTiles` är kundbilderna i kolumner, `Form` och `Field` är formulär, `Cta` och `Contact` avslutar sidor.
- `src/layouts/Campaign.astro`: kampanjsidor med formulär, som `/webbanalys` och `/kampanj---flerval`. De har `noindex` och länkas inte från sajten.
- `scripts/`: bildstorlekar och den lokala mottagaren för formulär.

## Regler

- Adresser från Webflow-sajten får inte ändras utan en 301-redirect.
- Använd skalan i `global.css` i stället för egna mått. Mellan sektioner: `section`. Mellan delar i en sektion: `part`. Inuti en del: 2, 4 eller 6. Sidmarginal: `gutter`. Hörn: `rounded-xl` på kort, `rounded-3xl` på stora ytor och knappar.
- Kalla inte ett avstånd `block` eller `inline`. Tailwind blandar ihop dem med `inline-block` och liknande.
- Bilder läggs i `src/` som original (JPG, PNG eller webp) och visas med `<Image>` från `astro:assets`. Bygget gör webp i rätt storlekar av dem. Lägg inte innehållsbilder i `public/`.
- Delningsbilden är undantaget och blir JPG, se `src/data/share.ts`.
- Säkerhetspolicyn i `astro.config.mjs` stoppar allt som inte är vårt eget. En ny tjänst, till exempel en inbäddad film, karta eller ett mätskript, måste läggas till där. Den gäller bara i det färdiga bygget. Skriv inte `style="…"` i HTML, det stoppas också.
- Knappar: `button` är vit. `button-dark` är svart och till för det viktigaste valet, som att skicka ett formulär. Använd den högst en gång bland knappar som står tillsammans. Knapparna i cookiefrågan ska se likadana ut, så att inget val lyfts fram.
- Ett kort där hela ytan går att klicka på: klassen `covering` på länken i rubriken, och `group relative` på kortet.
- En sida med `noindex` ska också undantas från sajtkartan i `astro.config.mjs`.
- Informativa bilder ska ha alt-text på svenska. Dekorativa bilder, och bilder bredvid en rubrik som säger samma sak, ska ha `alt=""`.
- Sajten följer WCAG 2.2 AA: en `h1` per sida, rubriker i ordning, allt går att nå med tangentbord och fokus syns.
- Innehåll som ska växa fram vid scroll får klassen `reveal`. Rörelsen är ren CSS och stängs av när besökaren har valt mindre rörelse. Allt annat som rör sig ska också respektera `prefers-reduced-motion`, och det som rör sig längre än fem sekunder ska gå att pausa.
- Titta på rörelser i det färdiga bygget (`npm run build` och sedan `npm run preview`), inte bara i `dev`. Stilmallen komprimeras först i bygget och kan bete sig annorlunda där.
- Ändra inte kundcitat utan att fråga.
- Skriv citattecken som ”så här”. Citat på ett annat språk märks med språket: `<span lang="en">…</span>`.

## Lägga till innehåll

- **Artikel:** `title` och `date` är obligatoriska. `description` används som ingress, i artikellistan och som metabeskrivning, så skriv den alltid. `excerpt` ger artikellistan en egen text. `categories` styr vilka ämnessidor artikeln visas på och vilka artiklar som kommer först under ”Fler artiklar”. Ämnena står i `src/data/categories.ts`. Faktaruta skrivs som `<aside>` och bild med bildtext som `<figure>`, med tomma rader runt Markdown-innehållet. Säljrutan (`cta`) hamnar sist, eller där det står `<!-- cta -->` i texten.
- **Case:** kopiera ett befintligt i `src/content/case/`. `##` blir etiketter i vänsterkanten och `---` en linje mellan kapitlen. Rubriken ”Så löste jag det” ska heta just så, för den får en linje under sig. `order` är löpnumret, och högst visas först. `client`, `author` och `skills` pekar på poster i `kunder.json`, `team.json` och `kompetens/`.
- **Äldre case:** ligger i `src/content/old-cases/` och visas på `/cases` under ”Tidigare arbeten”. `clientPage` är kundens id i `kunder.json`, och då visas caset också på kundens sida. `listed: false` döljer caset där och under ”Relaterade case”, men sidan finns kvar.
- **Tjänst:** en fil i `src/content/tjanster/` ger en sida och ett kort på `/tjanster`. `name` är kortets rubrik, `title` är texten och `order` är platsen.
- **Toppbild:** skriv `heroAlt` om bilden visar något som läsaren behöver veta.
- **Kund:** en post i `kunder.json` ger sidan `/kund/<id>`. Logotyperna som rullar på startsidan ligger i `src/assets/logos/` och listas i `LogoMarquee.astro`.
- **Medarbetare:** en post i `team.json` och en bild i `src/assets/team/`.

## Formulär och cookies

- Alla formulär byggs med `Form.astro` och `Field.astro`. De skickar JSON till adressen i `PUBLIC_CONTACT_ENDPOINT`, och `formular` säger vilket formulär det gäller. Lokalt tar `scripts/kontakt-lokalt.mjs` emot förfrågningarna och sparar dem i `lokala-forfragningar.txt`, som inte följer med till Git. Utan adress skickas inget, och besökaren hänvisas till mejl.
- `CookieConsent.astro` frågar innan något mäts. Google Analytics och LinkedIn laddas bara på oddhill.se och bara efter ja. Ett nytt mätskript läggs in där, och beskrivs på `/cookies`.

## Hosting

Sajten är statiska filer i `dist/`. Den som ska ligga på oddhill.se behöver en värd som:

- visar `/om-oss` från `om-oss.html`. Testa `/artiklar`, `/tjanster` och `/casestudies` först, för de finns både som fil och som mapp.
- svarar med `404.html` och status 404 på okända adresser.
- skickar vidare antingen från eller till www. `site` i `astro.config.mjs` ska stämma med valet.
- skickar vidare gamla adresser med 301: `/sv` och `/sv/*`, adresser med avslutande snedstreck, `/team/*`, `/testimonials/*` och `/case-category/*`. Läs också ut de vidarekopplingar som är inlagda i Webflow innan den sajten stängs.
- sparar `/_astro/*` länge i cachen. Filnamnen ändras när innehållet gör det.
- skickar de skydd som inte går att lägga i sidan: `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin` och `Content-Security-Policy: frame-ancestors 'self'`.
