# 🥚 The Olive Hen: a test target website for Digital Assurance

> A fictional egg shop and egg colour wiki, built as a **safe, realistic practice target for manual testing, test automation and AI-assisted testing with GitHub Agentic Workflows**.

![Status](https://img.shields.io/badge/status-draft%20v2-orange) ![Hosting](https://img.shields.io/badge/hosting-GitHub%20Pages-blue) ![Languages](https://img.shields.io/badge/languages-EN%20%7C%20NL%20%7C%20FR-green)

---

## Why this project exists

**The problem:** testers need an application to practise on that is realistic, stable and safe. Client systems can't be used for training, public demo sites change without warning, and none of them come with known, planted defects to find.

**The solution:** *The Olive Hen* is a small website we own completely. It has real business rules (prices, VAT, discounts, login, checkout), a data-driven wiki, a calculation engine and an animated movie. All of it is predictable, so expected results can be written down exactly. A switchable **bug mode** adds documented defects for training and tool demos.

We use it to:

- train new testers in test design and exploratory testing
- build and demo **test automation** (Playwright, visual and pixel checks, accessibility checks)
- try out **GitHub Agentic Workflows**: AI agents in GitHub Actions that test, triage and report on the site
- show clients what good test assets look like (test cases, bug reports, automation, reporting)

## The theme: olive eggs

The site is built around a simple piece of real genetics, explained in its wiki:

- **Blue eggs** come from one dominant gene (*oocyan*): one copy is enough.
- **Brown** is a coating sprayed on at the end, controlled by many genes.
- **Brown on blue = green or olive.** Cross a dark brown layer (Marans) with a blue layer (Araucana) and the daughters lay olive eggs.
- **Direction matters a little:** part of the brown is sex-linked, so a dark-egg *rooster* gives slightly darker olive daughters than a dark-egg *hen*.
- **Speckles** come from the **Welsummer** only (in this site's model).

It's simple enough to explain in five minutes, yet rich enough for meaningful test cases.

## What's on the site

| Page | What it does | Test focus |
|---|---|---|
| **Home** (`index.html`) | Introduction and an "egg rainbow" of all breeds | Navigation, visuals |
| **Egg wiki** (`wiki.html`) | How egg colour works, rooster vs hen, speckles, F1/F2, colour chart | Content, anchors, accessibility |
| **Breed pages** (`breed.html?b=<id>`) | 12 breeds: eggs per year, egg colour, hen and rooster photos and drawings, history | Data-driven pages, external images, URL parameters |
| **Egg colour tool** (`cross.html`) | Pick a rooster and a hen to see the daughters' eggs, with probabilities and the reversed cross | Business rules, calculations, URL state |
| **Egg quiz movie** (`quiz.html`) | Animated quiz with Quiz and Movie modes; can be frozen at any second | Visual and pixel checks, timing, scripted control |
| **Shop** (`shop.html`) | 13 egg products, €1.00–€2.50 per egg, with filters and sorting | Lists, filters, input validation |
| **Basket** (`basket.html`) | Quantities, discount code, delivery costs, VAT | Calculations, boundaries |
| **Log in** (`login.html`) | Fake login: test accounts, a locked account, a 3-attempt lockout | Authentication flows, negative tests |
| **Checkout** (`checkout.html`) | Address, BE/NL/LU postcodes, fake card payment with Luhn check | Form validation, end-to-end flows |
| **Confirmation and account** | Order number and order history | End-to-end flows |
| **Test lab** (`lab.html`) | Bug mode switch and reset of all test data | Test setup |

**Languages:** English, Dutch (nl-BE) and French (fr-BE), chosen from the menu at the top or with `?lang=en|nl|fr`.

## Quick start

### View it online
Once GitHub Pages is switched on, the site is live at `https://<owner>.github.io/<repo>/`.

### Run it locally
No build step and no dependencies: it's plain HTML, CSS and JavaScript.

```bash
cd site
python3 -m http.server 8000
# open http://localhost:8000
```

### Publish with GitHub Pages
GitHub Pages can deploy a branch only from `/ (root)` or `/docs`, so this repo publishes the `site/` folder with a small Actions workflow:

1. Add `.github/workflows/pages.yml`:

   ```yaml
   name: Deploy site to GitHub Pages
   on:
     push:
       branches: [main]
       paths: ["site/**"]
     workflow_dispatch:
   permissions:
     contents: read
     pages: write
     id-token: write
   concurrency:
     group: pages
     cancel-in-progress: true
   jobs:
     deploy:
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}
       steps:
         - uses: actions/checkout@v4
         - uses: actions/configure-pages@v5
         - uses: actions/upload-pages-artifact@v3
           with:
             path: site
         - id: deployment
           uses: actions/deploy-pages@v4
   ```

2. Under **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions**.
3. Push to `main`. After about a minute the site is live.

*Simpler alternative:* put the contents of `site/` at the top of the repository and choose **Deploy from a branch → main → / (root)**.

## Test data and hooks

### Test accounts (fake: never use real credentials)

| Email | Password | Behaviour |
|---|---|---|
| `tester@olivehen.test` | `Olive2027!` | Normal user |
| `breeder@olivehen.test` | `Marans#9` | Normal user |
| `locked@olivehen.test` | `Locked123!` | Account locked |

Test card: `4111 1111 1111 1111`, any future expiry date (MM/YY), any 3-digit CVC.

### Business rules (the "requirements")

- Prices are per egg and **include 6% Belgian VAT**. VAT shown = total − total ÷ 1.06.
- Delivery costs **€4.95**, or is **free from €25.00** after discount. Picking up at the farm is always free.
- Discount code **`OLIVE10`** gives 10% off the eggs, **once per order**.
- Quantity per product: **1–48**.
- Egg colour model: blue gene dominant (each parent passes it with chance copies ÷ 2); daughters' brown = **60% rooster + 40% hen**; speckles = average of both parents, called "speckled" from 1.5 out of 3.

### Automation hooks

- Every important element has a stable **`data-testid`**, the same in all languages.
- Every egg drawing carries **`data-egg-color`** with its exact hex colour. The centre of each egg is always plain base colour, so a 1-pixel screenshot can be checked.
- The quiz movie can be frozen: `quiz.html?mode=movie&t=23&paused=1`. In that frame the egg centre sits at stage point (480, 330) and must be `#96A46A`.
- Scripted control of the quiz through `window.eggQuiz` (`seek`, `play`, `pause`, `answer`, `state`, `scenes`).
- `I18N.missing` in the browser console lists any untranslated text.

### Bug mode

Add `?bugs=on` to any page (or use the **Test lab** page) to switch on planted defects. A red banner shows that bug mode is on. The list of planted bugs is kept by test leads in `docs/BUGS.md`. The Pages workflow publishes only `site/`, so the file never appears on the website. **If the repository itself is public, keep `BUGS.md` somewhere private instead** (for example a private repo or Confluence), or testers can simply read the answers.

## 🤖 GitHub Agentic Workflows

[GitHub Agentic Workflows](https://github.github.com/gh-aw/) (`gh aw`) is an open-source GitHub CLI extension from GitHub Next. It lets you describe repository automation in **Markdown** and runs AI agents for it in **GitHub Actions**. Each Markdown workflow is compiled into a `.lock.yml` file that Actions executes. The feature is in **public preview**, so expect changes.

### Planned agentic workflows for this repo

| Workflow | Trigger | What the agent does | Output |
|---|---|---|---|
| `daily-smoke-test` | Daily schedule | Opens the live site, runs the critical test cases from `TEST-CASES.md` and compares with expected results | A test report in a GitHub issue |
| `bug-triage` | New issue | Reads a bug report, adds labels (area, priority), checks it against the known bug list and asks for missing details | Labelled issue and a comment |
| `translation-check` | Pull request touching `i18n/` | Checks NL and FR texts for missing keys, placeholders and overflow risk | Review comment on the PR |
| `visual-colour-check` | Pull request touching `site/` | Freezes the quiz movie at set times and verifies the egg colours against the colour chart | Pass/fail check |
| `test-case-writer` | Pull request with a new feature | Suggests new test cases in the format of `TEST-CASES.md` | Review comment |

### Set-up (once per repository)

```bash
# 1. Install the GitHub CLI extension
gh extension install github/gh-aw

# 2. Prepare the repository for agentic authoring
gh aw init

# 3. Add the AI engine secret (in the GitHub UI under
#    Settings → Secrets and variables → Actions, or with the CLI)
gh aw secrets set

# 4. Write a workflow as Markdown in .github/workflows/, then compile it
gh aw compile

# 5. Run it from the Actions tab, or:
gh aw run daily-smoke-test
```

> **Review before you merge.** Agent-written changes, comments and test results must be reviewed by a person before they're trusted.

## Repository structure

```
.
├── README.md              ← this file
├── TEST-CASES.md          ← critical test cases for validating the site
├── site/                  ← the website (publish this folder with GitHub Pages)
│   ├── *.html             ← pages
│   ├── css/style.css
│   └── js/
│       ├── data.js        ← breeds, prices, egg genetics values
│       ├── genetics.js    ← egg colour model
│       ├── art.js         ← drawn chickens and eggs (SVG)
│       ├── common.js      ← header, basket, fake login, bug mode
│       ├── i18n.js        ← language engine
│       ├── i18n-ui.js     ← NL/FR interface texts (generated)
│       └── i18n-breeds.js ← NL/FR breed texts (generated)
├── i18n/                  ← editable translation source + generator (gen.py)
├── tests/                 ← example Playwright tests
├── docs/BUGS.md           ← planted bug list (test leads only, keep private)
└── .github/workflows/     ← agentic workflows (*.md) and compiled *.lock.yml
```

## Known limits

- **No backend.** Basket, login and orders live in the browser (localStorage and sessionStorage). API and security testing need a later version with a real back end.
- **Simplified genetics.** The 60/40 rooster weighting is a teaching assumption, not a measured value.
- **Draft content.** Breed facts and NL/FR translations still need review by a breed expert and native speakers.
- **Photos** load live from Wikimedia Commons with credits; if they can't load, drawings are shown instead.

## Contributing

1. Create a branch and make your change.
2. Update `TEST-CASES.md` if the behaviour changes.
3. For text changes, edit `i18n/ui.py` or `i18n/breeds.py` and run `python3 i18n/gen.py`.
4. Open a pull request. The agentic review workflows (once active) will comment.

## Disclaimer

*The Olive Hen* is fictional. Nothing is for sale, no real payment is processed, and the test accounts are public on purpose. Don't enter real personal data or real card numbers.

---

Maintained by the Cegeka Digital Assurance team.
