# Editing Ivan's portfolio

Run commands from the repository root with Node 22 or later. No dependency install is needed.

- Run `npm test` after changes. It builds all pages, validates IDs, local links, media and fragments, and writes `dist/`. Never edit generated files.
- Run `npm run dev` for the local preview. Rebuild with `npm run build` after edits, then refresh. Review the home page and a case study at 390px and desktop widths. Check keyboard navigation, image zoom, the contact form without sending, and mobile wrapping.
- GitHub Pages deploys only `dist/` on a push to main. Keep existing page slugs, section IDs and PDF paths stable.

## Where to change things

- `src/content/profile.js` holds the bio, experience, pilot figures and shared links.
- `src/content/friendchise.js` contains the web, mobile and lessons case studies.
- `src/content/projects.js` registers every project by its URL slug. Sections use [id, heading, paragraph, optional media]. Media uses [filename, caption]. Separate phone screenshots with spaces and use filenames without spaces. A video needs a matching -poster.jpg.
- `src/components/` contains the shared shell, homepage, project renderer and stack illustration. Reuse the link, links and stats helpers. Templates are trusted source code. Escape new HTML attribute values and never insert user input.
- `src/styles/` contains shared, homepage and case styles. Use the existing ink, muted, blue and line variables. Keep motion optional and preserve visible keyboard focus.
- `public/` ships as-is, including the resume, report, product media and image viewer. Only put public files here.
- `archive/` holds unused originals and historical notes. Skip it during normal edits. It is ignored locally and excluded from the Pages build. Older originals remain in Git history.

- `src/components/icons.js` and `visuals.js` contain the shared SVG icons and illustrative project examples. Use the project visual key on both the homepage and the case study.
- `src/content/mercor.js` holds public course records, aggregate counts and the 2026 domain ranking. Keep the year and comparison group with the ranking. Keep client, project and task details out of the repository.
- `src/content/resume.js` is the editable résumé. Regenerate its public PDF with `npm run resume` on macOS.

## Writing

Use first-person Australian English. State Ivan's role and a concrete result first. Keep estimates labelled, distinguish accumulated pilot users from daily staff, and avoid inventing numbers or dates. At ECHT Ivan specified and validated the workflow. The vendor implemented the changes. QA Wolf was an assessment. The e-commerce storefront is a tutorial project.

## Interaction

- Edit `src/components/stack.js` for the linked architecture illustration, `gallery.js` for screenshots and `navigation.js` for highlights and section stops. Use stable IDs as link targets.
- Shared browser behaviour is in `public/ui/`. Keep the scripts deferred and in order. The gallery runs only on the homepage. Check native fragment links, reduced motion, keyboard controls and the static fallback when changing scripts.
- `src/styles/interaction.css` holds the interactive controls and theme variables. `motion.css` contains animation rules. Never hide content until a scroll handler runs.

- Use `src/components/destination.js` for link behaviour. Internal pages stay in the current tab. External sites open separately. Local media and PDFs use previews with native fallback links.
- The project folder lives in `src/components/folder.js` and `src/styles/folder.css`. Projects with a thumbnail appear automatically. Supply a short `preview` or the summary will be used.
- Mark numeric highlights and statistics with `data-counter`. The visual frame is temporary. Keep the real number in the HTML for accessibility and live updates.

## Workshop

- Edit TouchDesk copy in `src/content/workshop.js` and its sketch in `src/components/workshop.js`. Keep prototype goals distinct from working features.
- The optional puzzle runs on the home page only. Each level in `public/ui/puzzle.js` pairs an ordered route with clockwise turns indexed by tile. Run `npm test` to validate all solutions.
- The homepage walkthrough reuses the task poster. Keep video playback opt-in and update the duration and chapter text if you replace the cut.
