## 2026-12-14 — Bilingual documentation and feature previews

- Added matching Indonesian/English README files with language links and the owner logo.
- Added three browser captures of actual feature screens with route, revision and SHA-256 evidence.
- Updated verification notes; production integrations and prior QA/legal status remain unverified.

# Changelog

## Unreleased - 2026-12-13

- Rename the commercial product and local package folder to Velora School Management (`Velora-School-Management`).

- Add a local UI preview, a manifest-based stack diagram, asset sources, and verification evidence to the commercial README.
- Keep deployment, ZIP packaging, remote push, and final commercial terms pending.

All notable changes to **Management Digital** are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html) aligned with `package.json` (`0.1.0`).

## [0.1.0] - 2026-12-13

### Added
- `VERSION` file (`0.1.0`) aligned with `package.json`.
- `COMMERCIAL-LICENSE.md` draft commercial license for Velora ID (pending owner approval).
- `THIRD-PARTY-NOTICES.md` summarizing open-source dependencies and attributions.
- `CHANGELOG.md` release history.

### Documentation & Commercial Packaging (`commercial` branch)
- Verified `README.md` commercial edition documentation (`d2cbe35`).
- Verified `.env.example` template without real secrets.
- Audited source code, dependencies, and Git history without modifying application source code.

### Prior Application Updates (on `main` / `commercial` base)
- `7650be2`: Filter active year, UI fields, and hide unconfirmed students from active list in re-registration.
- `186e56d`: Fix CMS settings upsert and letters month type mismatch.
- `cbddb3d`: Switch image uploads to local storage route handler.
- `efb8e6b`: Remove secret build args in Dockerfile and fix lint error in posts API.
- `ac22051`: Organize root files into `scripts/`, `docker/`, and `docs/` directories.
