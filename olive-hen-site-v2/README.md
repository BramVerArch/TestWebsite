# The Olive Hen: egg colour test website (version 2)

A fictional website for practising manual and automated testing. It runs as plain HTML, CSS and JavaScript, with no server or build step needed, so it can be hosted on **GitHub Pages**.

## What's inside

| Page | What it does | Good for testing |
|---|---|---|
| `index.html` | Home page with an "egg rainbow" | Navigation, visual checks |
| `wiki.html` | How egg colour works: blue gene, brown coating, rooster vs hen, Welsummer speckles, F1/F2, colour chart | Content, anchors, accessibility |
| `breed.html?b=<id>` | One page per breed (12 breeds): eggs per year, egg colour, hen and rooster photos and drawings | Data-driven pages, missing parameters, external images |
| `cross.html` | Egg colour tool: pick a rooster and a hen to see the daughters' eggs, with the reversed cross | Business rules, calculations, URL state |
| `quiz.html` | Animated egg quiz with Quiz and Movie modes | Visual and pixel colour checks, timing, scripted control |
| `shop.html` | 13 egg products, €1.00–€2.50 per egg, with filters and sorting | Lists, filters, forms |
| `basket.html` | Quantities, discount code `OLIVE10`, delivery, VAT | Calculations, edge cases |
| `login.html` | Fake login with test accounts, a locked account and a lockout after 3 failures | Authentication flows |
| `checkout.html` | Address, Belgian/Dutch/Luxembourg postcodes and fake card payment (Luhn check) | Form validation, end-to-end flows |
| `confirmation.html`, `account.html` | Order confirmation and order history | End-to-end flows |
| `lab.html` | Bug mode switch and a reset of all test data | Test setup |

Breed IDs: `araucana`, `ameraucana`, `cream-legbar`, `easter-egger`, `marans`, `welsummer`, `barnevelder`, `penedesenca`, `rhode-island-red`, `orpington`, `sussex`, `leghorn`.

## Put it on GitHub Pages (about 10 minutes, no coding)

1. On GitHub, create a new repository, for example `olive-hen`. Make it **private** if your plan supports private Pages; otherwise check Cegeka policy before making it public.
2. Click **Add file → Upload files** and drag in **the contents of the `site` folder** (the files `index.html` etc. must sit at the top level). Commit.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, branch `main`, folder `/ (root)`. Save.
4. After a minute the site is live at `https://<your-account>.github.io/olive-hen/`.

To test locally, run `python3 -m http.server` in the `site` folder and open `http://localhost:8000`.

## Languages

The site is available in **English, Dutch (nl-BE) and French (fr-BE)**. Pick a language from the menu at the top right; the choice is remembered in the browser. You can also add `?lang=en`, `?lang=nl` or `?lang=fr` to any page address.

- Prices follow the language: `€35.10` (EN), `€ 35,10` (NL), `35,10 €` (FR).
- `data-testid` attributes and egg colour codes are the same in every language, so automated tests work in all three.
- Translations live in `site/js/i18n-ui.js` (interface) and `site/js/i18n-breeds.js` (breed pages). The editable source is in `i18n/ui.py` and `i18n/breeds.py`; run `python3 i18n/gen.py` to regenerate the JavaScript files.
- A missing translation falls back to English and is listed in `I18N.missing` in the browser console, which is a handy check for testers.

## What changed in version 2

- Only Welsummers (and crosses with a Welsummer parent) lay speckled eggs. Marans, Barnevelder, Penedesenca and the others now lay plain eggs.
- The site is available in Dutch and French, with a language menu at the top.
- Colour names were tuned: Marans rooster × Araucana hen is now called "olive"; the reverse cross is "sage green".

## Test accounts

| Email | Password | Behaviour |
|---|---|---|
| tester@olivehen.test | Olive2027! | Normal |
| breeder@olivehen.test | Marans#9 | Normal |
| locked@olivehen.test | Locked123! | Account locked |

Test card: `4111 1111 1111 1111`, any future expiry date, any 3-digit CVC.

## Bug mode

Open any page with `?bugs=on` (or use the Test lab page) to switch on planted defects. A red banner shows that bug mode is on. The list of bugs is in `docs/BUGS.md`. **Don't upload that file to the public site.**

## Business rules (the "requirements")

- Prices are per egg and **include 6% Belgian VAT**. VAT shown = total − total / 1.06.
- Delivery costs €4.95, or is free from €25.00 (after discount). Picking up at the farm is free.
- `OLIVE10` gives 10% off the eggs and can be used once per order.
- Quantity per product: 1–48.
- Egg colour: daughters' brown = 60% rooster + 40% hen; blue gene dominant (each parent passes it with chance copies/2); speckles = average of both parents. "Speckled" from 1.5/3.

## Photos

Breed pages load hen and rooster photos live from Wikimedia Commons, with author and licence shown under each photo. If the photo can't load (offline, or blocked by a firewall), the drawing is shown instead. Photos come from a search, so check that each one really shows the right breed before a demo.

## Known limits of this draft

- The genetics model is simplified and the 60/40 rooster weighting is an assumption.
- Breed facts are typical ranges drafted from general sources; check them before using them outside the test site.
- Everything is stored in the browser (localStorage and sessionStorage). There's no backend, so API and security testing need a later version.
