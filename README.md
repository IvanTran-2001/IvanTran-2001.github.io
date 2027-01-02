# Ivan Tran · Portfolio

A static portfolio built from reusable HTML components with Node.js 22+. No package installation, browser framework or third-party fonts are required.

- `npm run dev` builds the site and serves it at http://127.0.0.1:4173.
- `npm test` checks the internal references and regenerates the site. Refresh the browser after a rebuild.
- Open `dist/index.html` directly for an offline preview. External demos, email and Formspree require their respective services.

See [AGENTS.md](AGENTS.md) for the source map and editorial conventions. GitHub Actions builds and publishes only the contents of `dist/` on main.

## Publishing

Choose **GitHub Actions** under Settings → Pages → Build and deployment. The workflow runs the build and checks on pushes to main and publishes only `dist/`. The committed PDF is a static asset. The Linux build does not run Swift.

## Updating the résumé

Edit `src/content/resume.js`. The public project count and course records live in `src/content/mercor.js`. Run `npm run resume` on macOS with Xcode command line tools, inspect the PDF, then run `npm test`. Include the regenerated PDF in the same commit as changes to its content.

Local PDFs use the shared popup. Set the title and page count in `src/components/destination.js`. Run `swift scripts/resume/previews.swift` on macOS after adding or replacing PDFs, then commit the updated page images and selectable JSON text layers. The résumé script already does this.

## GitHub activity

The Pages workflow refreshes the public contribution calendar on deployment and hourly at 17 minutes past the hour. Scheduled runs skip deployment when the rolling calendar is unchanged or GitHub cannot be reached. Visible tabs check the published activity.json on load and every 15 minutes. Run `node scripts/activity.js` to refresh the dated snapshot locally. If GitHub is unavailable or changes its calendar markup, the build keeps the committed snapshot. The selector shows a rolling year and completed years with contributions from 2026 onwards. Completed years are cached. Only dates, daily totals and intensity levels are stored. Active days have at least one contribution. Streaks are consecutive active days within the selected period.
