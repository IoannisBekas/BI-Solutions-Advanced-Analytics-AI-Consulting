# BI Solutions Group

Monorepo for the BI Solutions Group website and its hosted product experiences.

## Project worksheets

These six short tests use example data. Each page explains the evidence behind the project and offers an editable CSV in English, Greek and German.

The [project references](https://www.bisolutions.group/reviews) distinguish client projects, individual reviews and in-house products. For a live website example, follow the [e-synergo programme and contact journey](https://www.bisolutions.group/projects/e-synergo).

| Service | Worked example and CSV |
| --- | --- |
| [Business Intelligence & Power BI](https://www.bisolutions.group/services/power-bi-consulting) | [Check remaining staff capacity after leave and assignments](https://www.bisolutions.group/case-studies/risenfire-workforce-reporting#worksheet) |
| [AI Consulting & Automation](https://www.bisolutions.group/services/ai-automation) | [Test invoice exceptions before approving payment](https://www.bisolutions.group/case-studies/accounting-firm-automation#worksheet) |
| [Data Strategy & Cloud](https://www.bisolutions.group/services/data-strategy-cloud) | [Reconcile survey responses with a published total](https://www.bisolutions.group/case-studies/survey-data-reporting#worksheet) |
| [Web & Search Visibility](https://www.bisolutions.group/services/web-development-seo) | [Test language and service selection on an enquiry form](https://www.bisolutions.group/case-studies/multilingual-enquiry-journey#worksheet) |
| [Content Operations & Digital Products](https://www.bisolutions.group/services/content-operations-digital-products) | [Review a learning product before release](https://www.bisolutions.group/case-studies/ai-learning-products#worksheet) |
| [Training & Mentorship](https://www.bisolutions.group/services/training-mentorship) | [Prepare for a DEA or AHP model review](https://www.bisolutions.group/case-studies/data-analysis-mentoring#worksheet) |

Try the [worked SQL example](docs/survey-reconciliation/) to see how six yes answers in a ten-row export can give a 75% result.

For a model review, open the sample in the [Power BI workspace](https://www.bisolutions.group/power-bi-solutions/workspace/) and trace a measure back to its source. For a data pipeline example, compare the [BNB dashboard](https://www.bisolutions.group/bnb-companies/) with the [Opendoor dashboard and research brief](https://www.bisolutions.group/projects/opendoor-telemetry).

Run `npm run generate:worksheets` after editing [the examples](apps/client/src/data/decisionSheets.ts). The [download files](apps/client/public/worksheets/) include a blank fourth column for your own figures or notes.

## Repository structure

| Path | Purpose |
| --- | --- |
| `apps/client` | Main React and Vite marketing website |
| `apps/server` | Express API and production static server |
| `apps/quantus` | Quantus research workspace and API |
| `apps/powerbi-solutions` | Power BI Solutions workspace |
| `apps/bonusaki` | Bonusaki pilot experience |
| `apps/bnb-companies` | BNB treasury and CEBE dashboard at `/bnb-companies/` |
| `apps/sol-companies` | Solana treasury and CESE dashboard at `/sol-companies/` |
| `apps/btc-companies` | Bitcoin treasury and CEBTC dashboard at `/btc-companies/` |
| `shared` | Shared schemas used across applications |
| `script` | Build, prerender, validation, and operations scripts |
| `docs` | Technical, operational, and editorial documentation |

Editable blog-cover masters live in `apps/client/design/blog-covers/v4`; published PNGs live in `apps/client/public/blog/article-covers-v4`.

## Local setup

1. Copy `.env.example` to `.env` and set the required local values.
2. Install the root and nested application dependencies:

   ```powershell
   npm ci
   npm --prefix apps/quantus ci
   npm --prefix apps/powerbi-solutions ci
   ```

3. Start the full development application:

   ```powershell
   npm run dev
   ```

The main site is available at `http://127.0.0.1:5001`.

The treasury dashboards are included by `npm run build` and served by both the development and production server. Their public build includes only `index.html`, `css/`, `js/`, and `data/`; updater scripts and local credentials are not published. They remain public and indexable through their canonical URLs and sitemap entries, but are not linked from the homepage, navigation or footer.

Token prices refresh directly from public market feeds. Stock closes come from the checked-in `data/market.json` snapshots, refreshed at 22:00 UTC on weekdays by `.github/workflows/update-treasury-market-data.yml`. The optional repository secret `UW_API_KEY` enables Unusual Whales quotes; the update scripts also support Yahoo Finance. See each dashboard's README for manual refresh commands.

## Verification

```powershell
npm run check
npm run test:ai-learning
npm --prefix apps/quantus run lint
npm --prefix apps/quantus test
npm --prefix apps/powerbi-solutions run lint
npm --prefix apps/powerbi-solutions test
npm run build
npm run check:seo
```

The SEO check validates the prerendered sitemap routes after a build. The CI workflow also runs the Quantus Python tests, dependency audits, encoding and environment scans, and production route smoke tests.

## Generated and local-only folders

The following paths are intentionally excluded from Git and can be regenerated or contain machine-local state:

- `dist/`, nested `dist/` folders, `output/`, and `outputs/`
- `node_modules/` folders
- `data/` runtime databases
- local `.env` files
- local cinematic source videos under `apps/client/public/scroll-world*`
- `archive/local-outputs/` for retained operational artifacts that should not be published

The committed cinematic posters are sufficient for the production homepage. Large source video renders remain local-only.

## Documentation

- [Technical documentation](docs/technical-documentation.md)
- [AI Learning products and email delivery](docs/ai-learning-products.md)
- [Blog-cover visual system](docs/blog-cover-style-guide.md)
- [Bonusaki operations](docs/bonusaki/README.md)

Pushes to `main` run validation and deploy the static site through GitHub Pages. Railway uses the same branch for the full production service.
