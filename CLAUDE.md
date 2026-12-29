# CLAUDE.md

This repository is the bilingual website of the Spatiotemporal Intelligence, Sensing and Navigation Group (STIN Group) at The University of Hong Kong. It is no longer the upstream as-folio template repository.

Read [`AGENTS.md`](AGENTS.md) for the current architecture, data model, editing rules, and commands. In short:

- Astro 6 static site; Chinese pages at the root, English pages under `/en/`.
- Keep Chinese and English content in sync (`src/i18n/`, `src/data/`).
- Do not fabricate publications, patents, or awards; see `CONTENT_CHECKLIST.md` for unverified items.
- Run `yarn test:types`, `yarn lint:ci`, `yarn test`, and `yarn build` before finishing.
