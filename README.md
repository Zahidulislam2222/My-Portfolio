# Zahidul Islam: portfolio

The source of [zahidul-islam.com](https://zahidul-islam.com), the work of Zahidul Islam, founder of
[MehZ Solution](https://mehzsolution.com). It shows my own products, client work and independent builds.
Each project has its own page: the problem, what I built, the result, what went wrong along the way and
its limits.

## How it is built

- **React 18, TypeScript and Vite.** The build writes every page as finished HTML, so the text can be read
  without JavaScript, by search engines and by AI crawlers. React then takes over in the browser.
- **One owner for every text.** Components hold no copy; everything comes from `src/config/`, checked by
  [zod](https://zod.dev) schemas at build and test time.
- **No form and no cookies.** The site links to email, WhatsApp and the request form of the studio. The host counts
  page views without cookies (Vercel Web Analytics).
- **Self-hosted fonts and pictures**, with smaller versions for phones.

| Path | What it holds |
|------|---------------|
| `src/config/studio.config.ts` | Project cards and texts, their order and groups, labels, section texts |
| `src/config/project-evidence.config.ts` | Per project: who it was for, before and after, the public PDF |
| `src/config/portfolio.config.ts` | Contact addresses, links per project, client reviews |
| `src/config/seo.config.ts` | Path, title, description, preview picture and structured data of every page |
| `src/config/hero.config.ts` | The turning cards at the top of the home page |
| `src/components/studio/` | The design and its parts |
| `src/pages/` | Work list, project page, 404 |
| `scripts/` | Prerendering, pictures, PDFs and the document sync |

## Run it

```bash
npm install
npm run dev             # http://localhost:8080
npm run lint
npm run test
npm run build           # pages, sitemap and 404 into dist/
npm run preview:static  # serves dist/ the way the host does, http://localhost:4174
```

The site needs no environment variables. `.env.example` lists the optional ones of the sync tool.

## Change or add a project

1. Add the card to `studioProjects` and its evidence to `projectEvidence`. The tests require both.
2. Put the cover into `public/studio/`, or describe it in `scripts/client-covers/build.py`, which draws the cover
   and its link preview.
3. Add the id to `studioConfig.spotlight.order`. The order also decides the groups on the Work page.
   An id in `unlisted` keeps its page but leaves the lists, the sitemap and the search engines.
4. Run the scripts for the files that are made from these texts:

```bash
python scripts/make_web_images.py     # card pictures and link previews
python scripts/make_home_preview.py   # link preview of the home page
python scripts/make_case_pdfs.py      # PDFs labelled "Case study (PDF)"
```

## Project documents

Most project PDFs are exported from the project's own Google Doc by one local command:

```powershell
.\project-sync.cmd status --online
.\project-sync.cmd sync adrevora-ai
.\project-sync.cmd sync adrevora-ai --apply --reviewed
```

The first line reports what changed, the second previews, the third writes the reviewed result. Replace the
id with another registered project, or with `all`. `--json` prints detailed receipts.

- The private registry is `memory/project-sync/registry.json`. It maps each project to one existing Doc and
  one stable file name in `public/docs/`. A `google` source exports the Doc; a `curated` source keeps a
  reviewed PDF, for example a case study made by `make_case_pdfs.py`.
- Private notes are only used to notice a change. Their text is never uploaded.
- Exports are checked for readable text and obvious private material before anything is replaced.
  `public_redactions` in the registry can replace a line, such as a private address, in the exported copy;
  the Doc stays as it is. `never_public` lists what no published PDF may hold, for example the private mail
  address; an export with it is refused, and `status` reads the published files for it too.
- An optional public JSON bundle can update a project's texts in the three config files. Bundles and PDFs are
  staged first, backed up and rolled back when a write fails.
- To edit a Doc itself, pass a reviewed `batchUpdate` file with `requests` and
  `writeControl.requiredRevisionId` through `--requests`. The tool edits that same Doc and refreshes its PDFs.
  A remote edit cannot be undone by the local rollback: after an interruption, inspect the Doc and run the
  sync again without `--requests`. Never repeat an uncertain edit blindly.
- After a crash, look at the recorded process before removing a stale lock.
- Read-only status needs only Python. Exports need `google-api-python-client`, `google-auth-httplib2`,
  `google-auth` and `PyMuPDF`.

The sync never publishes. Test, build and review first, then push.

## Deployment

A push to `main` is built and published by Vercel. `vercel.json` sends the older addresses to
zahidul-islam.com.

## Contact

[hello@zahidul-islam.com](mailto:hello@zahidul-islam.com) ·
[LinkedIn](https://www.linkedin.com/in/zahidul-islam-developer/) ·
[MehZ Solution](https://mehzsolution.com)
