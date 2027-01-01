# CLAUDE.md

This repository is the bilingual website of the Intelligent Spatial Sensing and Navigation Studio (STIN Studio) at The University of Hong Kong. It is no longer the upstream as-folio template repository.

Read [`AGENTS.md`](AGENTS.md) for the current architecture, data model, editing rules, and commands. In short:

- Astro 6 static site; Hong Kong Traditional Chinese pages (`zh-HK`) at the root, English pages under `/en/`.
- Keep Hong Kong Traditional Chinese and English content in sync (`src/i18n/`, `src/data/`); do not introduce Simplified Chinese characters into site copy.
- Do not fabricate publications, patents, or awards; see `CONTENT_CHECKLIST.md` for unverified items.
- Run `yarn test:types`, `yarn lint:ci`, `yarn test`, and `yarn build` before finishing.
