<div align="center">
<img src="public/assets/logo.svg" alt="Foundry Works concept logo" width="80">
<h1>Foundry Works.</h1>
<p><strong>Built for what's next.</strong></p>
<p>A fictional commercial-construction website concept, designed as an independent portfolio demonstration.</p>
<p><strong><a href="https://foundry-works-demo-beta.vercel.app/">Open the live fictional concept</a></strong></p>
</div>

## Website preview

![Foundry Works hero, featuring an original illustrated industrial building](docs/preview-desktop.jpg)

*Actual desktop screenshot of this fictional website concept.*

## Project purpose

Commercial construction buyers need a concise visual introduction and a way to explore the relevant project type before beginning an inquiry. Foundry Works presents a possible website design with a distinctive architectural editorial style, a filterable project index, structured case-study detail and a private, local project-brief flow.

**This is not an existing construction company, contractor, client engagement, completed project or real-world offer.** Every project scenario, artwork and brand element is a fictional design concept. The site makes no claim about clients, completed projects, certifications, team headcount, revenue, safety record or financial results.

## Intended audience and use cases

| Audience | What the concept demonstrates |
| --- | --- |
| Construction business owners and marketing teams | A focused capabilities page and project portfolio that helps prospective buyers find relevant work. |
| Prospective commercial project buyers | Browse project categories, inspect illustrative project details and draft a structured local brief. |
| Frontend designers and developers | Responsive editorial composition, original artwork, keyboard-friendly interactions and a privacy-preserving brief flow. |

## Experience the demo

1. Open the live website and scroll to the project index.
2. Filter between industrial, commercial and infrastructure concepts; open a project for the detailed scenario.
3. Open the project brief, enter fictional requirements, check the local preview and download the Markdown.
4. On a narrow screen, use the mobile menu and inspect the same project details. Nothing is submitted to a business or stored remotely.

### Design direction

A dark charcoal and warm sand palette, original geometric architectural drawings, bold condensed headings, restrained technical-grid detail, and editorial rather than card-heavy presentation. The illustration-first art direction is deliberate: it communicates the visual design without presenting imagined buildings as photographs.

The design research used publicly accessible first-party construction-sector websites to understand the distinction between industrial, commercial and infrastructure typologies: [Larsen & Toubro's Buildings & Factories business](https://annualreview.larsentoubro.com/building-factories.html), [Shapoorji Pallonji's commercial construction business](https://www.shapoorjipallonji.com/business/EngineeringAndConstruction/commercial-contracting), and [its industrial construction business](https://www.shapoorjipallonji.com/business/EngineeringAndConstruction/industrial-construction). No logos, text, project records or media from those companies were copied.

## What works

| Feature | Implementation |
| --- | --- |
| Homepage and capability overview | Responsive editorial design with explicit fictional-concept framing |
| Project index | Three distinct invented typologies; filters and matching live count |
| Project details | Keyboard-accessible native dialogs; illustrative brief, scope and constraints; Escape and focus return |
| Local inquiry | Validated structured form, preview of actual input, real Markdown file download |
| Privacy | No contact collection or external form destination; no database, analytics, tracking or account |
| Mobile navigation | Expandable menu, closes upon selection or Escape, clear focus controls |
| Progressive web basics | Local fonts, original SVG assets, favicon, app icons, manifest, cached offline shell, reduced-motion support |
| Secure static deployment | Content security policy, no external runtime dependencies, no API keys |

![The actual filterable project index](docs/preview-projects.jpg)

| Project detail | Mobile homepage |
| --- | --- |
| ![Actual transit support hub concept dialog](docs/preview-case-study.jpg) | <img src="docs/preview-mobile.jpg" alt="Actual mobile homepage at 390 CSS pixels" width="300"> |

The project's inquiry form does not ask for personal details and makes no submission. It validates the category, objective, timeline and site status, builds a readable local preview, and downloads Markdown. The browser form uses a fail-closed dialog method in the absence of JavaScript.

## Run and deploy

Node.js 20+ is enough to run this static project. All application code, illustrations and fonts are local.

```sh
npm ci
npm test
npm run dev
# Open http://127.0.0.1:4196
npm run build
# Production output: dist/
FOUNDRY_DIR=dist npm run dev
```

Vercel is configured to use `npm run build` and serve the `dist` directory. There are no required secret environment variables or paid services.

### Architecture

```mermaid
flowchart LR
 A[Static semantic HTML] --> B[Responsive CSS and original SVG illustrations]
 A --> C[Client-side JavaScript]
 C --> D[Three fictional concept records]
 D --> E[Filter and project-detail dialog]
 C --> F[Validate inquiry fields]
 F --> G[Local preview]
 G --> H[Markdown download]
 I[Service worker and manifest] --> A
```

- `public/index.html`, `style.css` — semantic page, responsive layout and design tokens.
- `public/model.js` — fictional records, filters, validation and Markdown generation.
- `public/app.js` — navigation, rendering, dialogs, form and download interactions.
- `public/assets/` — original brand marks, icons and original programmatically generated architectural illustrations.
- `scripts/make-art.py` — reproducible generator for the original SVG illustrations; Python standard library only.
- `public/fonts/` — locally hosted Barlow Condensed and DM Sans fonts, with their SIL Open Font License notices.
- `tests/` — deterministic model checks and browser workflow tests.
- `docs/` — actual screenshots and [observed browser checks](docs/browser-checks.txt).

## Quality evidence

| Gate | Result |
| --- | --- |
| Model tests | 7/7 pass: distinct concept records, filters, field validation, normalization, actual Markdown content and HTML delimiter escaping |
| Browser checks | 26/26 pass on local production build: project filters/details, keyboard dismissal and focus restoration, invalid/valid brief, actual Markdown download, no submission request, mobile menu, offline reload and no page errors |
| Responsive | No horizontal overflow at 320/360/375/390/768 CSS pixels; desktop and mobile captures |
| Build | Static build successful, no runtime packages |
| Public release | Vercel production READY; anonymous homepage and all 19 deployed static files matched the locally tested build byte-for-byte |
| Independent live smoke | Fresh public browser: Commercial filter returned only Workplace courtyard; case detail showed the fictional marker; synthetic local brief preview and actual downloaded Markdown contained the entered values and explicit no-inquiry-sent disclaimer. Live network trace not performed; local no-submission-request check passed. |
| Offline | Service worker controlled a page; offline reload and filtering verified after a complete online visit |
| Content | All concepts, images and brand explicitly fictional; no real customer details or fabricated commercial evidence |

Browser checks require Python Playwright with Chromium. Install the test browser using Playwright's standard setup. In one terminal, run the compiled production site; in another, run:

```sh
FOUNDRY_DIR=dist PORT=4196 npm run dev
# Other terminal:
FOUNDRY_ARTIFACTS=/tmp/foundry-artifacts python tests/browser.py
# Optional CHROMIUM_PATH for an existing Playwright-compatible Chromium binary
```

Physical-device installation, all browsers, screen-reader acceptance and any real inquiry integration require separate validation. Local browser interaction testing and signed-out HTTP asset verification are separate gates. Offline operation needs a complete initial online load.

## For a real client

Replace each invented case study with a client-authorized, source-backed project description and approved photography. Verify actual company identity, contact details, services and claims; confirm privacy/retention and receiving inbox before implementing a real inquiry service. Never use the fictional examples as claims about a contractor, and never treat this portfolio concept as evidence of completed work for a paying client.

## Media and typography

The four architectural SVG files and mark were created specifically for this concept. They are stylized illustrations, not actual project photographs or engineering drawings and must not be used for engineering decisions. The original art generator is included.

Fonts: **Barlow Condensed** and **DM Sans**, distributed under their included [OFL notices](public/fonts/Barlow-OFL.txt) and [DM Sans license](public/fonts/DM-Sans-OFL.txt). No external stock images or third-party logos. A separate commercial reuse license for the newly written project source/artwork has not been selected.
