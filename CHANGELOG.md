# <img src="https://matterbridge.io/assets/matterbridge.svg" alt="Matterbridge Logo" width="64px" height="64px">&nbsp;&nbsp;&nbsp;Matterbridge camera plugin changelog

[![npm version](https://img.shields.io/npm/v/matterbridge-camera.svg)](https://www.npmjs.com/package/matterbridge-camera)
[![npm downloads](https://img.shields.io/endpoint?url=https://gist.githubusercontent.com/Luligu/b21088ab9c9f2b119b42c33f0fef218d/raw/npm-matterbridge-camera.json)](https://www.npmjs.com/package/matterbridge-camera)
[![Docker Version](https://img.shields.io/docker/v/luligu/matterbridge/latest?label=docker%20version)](https://hub.docker.com/r/luligu/matterbridge)
[![Docker Pulls](https://img.shields.io/endpoint?url=https://gist.githubusercontent.com/Luligu/b21088ab9c9f2b119b42c33f0fef218d/raw/docker.json)](https://hub.docker.com/r/luligu/matterbridge)
![Node.js CI](https://github.com/Luligu/matterbridge-camera/actions/workflows/build.yml/badge.svg)
![CodeQL](https://github.com/Luligu/matterbridge-camera/actions/workflows/codeql.yml/badge.svg)
[![codecov](https://codecov.io/gh/Luligu/matterbridge-camera/branch/main/graph/badge.svg)](https://codecov.io/gh/Luligu/matterbridge-camera)
[![tested with Vitest](https://img.shields.io/badge/tested_with-Vitest-6E9F18.svg?logo=vitest&logoColor=white)](https://vitest.dev)
[![styled with Oxc](https://img.shields.io/badge/styled_with-Oxc-9BE4E0.svg?logo=oxc&logoColor=white)](https://oxc.rs/docs/guide/usage/formatter.html)
[![linted with Oxc](https://img.shields.io/badge/linted_with-Oxc-9BE4E0.svg?logo=oxc&logoColor=white)](https://oxc.rs/docs/guide/usage/linter.html)
[![TypeScript Native](https://img.shields.io/badge/TypeScript_Native-3178C6?logo=typescript&logoColor=white)](https://github.com/microsoft/typescript-go)
[![ESM](https://img.shields.io/badge/ESM-Node.js-339933?logo=node.js&logoColor=white)](https://nodejs.org/)
[![matterbridge.io](https://img.shields.io/badge/matterbridge.io-online-brightgreen)](https://matterbridge.io)
![under development](https://img.shields.io/badge/status-under%20development-orange)

[![powered by](https://img.shields.io/badge/powered%20by-matterbridge-blue)](https://www.npmjs.com/package/matterbridge)
[![powered by](https://img.shields.io/badge/powered%20by-matter--history-blue)](https://www.npmjs.com/package/matter-history)
[![powered by](https://img.shields.io/badge/powered%20by-node--ansi--logger-blue)](https://www.npmjs.com/package/node-ansi-logger)
[![powered by](https://img.shields.io/badge/powered%20by-node--persist--manager-blue)](https://www.npmjs.com/package/node-persist-manager)

---

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

If you like this project and find it useful, please consider giving it a star on [GitHub](https://github.com/Luligu/matterbridge-camera) and sponsoring it.

<a href="https://www.buymeacoffee.com/luligugithub"><img src="https://matterbridge.io/assets/bmc-button.svg" alt="Buy me a coffee" width="120"></a>

---

## [1.0.4] - Dev branch

<a href="https://www.buymeacoffee.com/luligugithub"><img src="https://matterbridge.io/assets/bmc-button.svg" alt="Buy me a coffee" width="80"></a>

## [1.0.3] - 2027-01-01

### Breaking changes

- [matterbridge]: Require Matterbridge 3.11.10 or later.

### Changed

- [camera]: The image rotation and flip controls are no longer exposed: they did not change the image.
- [docs]: Update the `auto` resolution behavior with the OHF Matter Server 1.6.2 dashboard.
- [package]: Set the automator workflow to `dev`.
- [package]: Upgrade package.
- [package]: Bump `oxfmt` to v.0.85.0.
- [package]: Bump `oxlint` to v.1.100.0.

### Fixed

- [camera]: Use the test pattern only when the source is exactly `test`, not when it contains "test" (e.g. an RTSP URL with `latest`).

<a href="https://www.buymeacoffee.com/luligugithub"><img src="https://matterbridge.io/assets/bmc-button.svg" alt="Buy me a coffee" width="80"></a>

## [1.0.2] - 2026-12-27

### Breaking changes

- [matterbridge]: Require matterbridge v.3.11.9.

### Added

- [agents]: Add `SHARED-AGENTS.md` documenting the shared agent setup.
- [toolchain]: Add `TOOLCHAIN.md` v.1.0.1 documenting the native toolchain.
- [config]: Add the `640x360`, `1280x960` and `320x240` video resolutions and the matching bitrate hints.

### Changed

- [camera]: Pass `privacy: true` and disable `watermark` and `osd` features on `Camera` endpoints.
- [camera]: Pass `undefined` instead of an empty string for `audioSourceDevice` when audio is disabled.
- [package]: Set the automator workflow to `dev`.
- [docs]: Update schema and README descriptions for Matterbridge 3.11.9 camera resolution, bitrate, snapshot, and privacy behavior.

- [agents]: Update `AGENTS.md` to v.1.0.16.
- [agents]: Update the shared `plugin-frontend` rules and their Claude and Copilot wrappers to v.1.0.2 with Home Assistant Ingress and trailing-slash guidance.
- [codex]: Update `.codex/config.toml` to v.1.0.10.
- [vscode]: Update `.vscode/settings.json` to v.1.0.23.
- [vscode]: Update `.vscode/tasks.json` to pack local dependencies and download Docker installation scripts before running them.
- [docs]: Update `CONTRIBUTING.md` to v.1.0.1 and version `CODE_OF_CONDUCT.md` as v.1.0.0.
- [scripts]: Update `scripts/downloads.mjs`.
- [scripts]: Update `scripts/git-sync-dev.mjs` to v.2.1.0 to protect commits pushed from other machines.
- [scripts]: Update `scripts/prepublish-clean.mjs`.
- [package]: Delegate package metadata cleanup in `prepublishOnly` to `scripts/prepublish-clean.mjs`.
- [package]: Bump `@types/node` to v.26.6.12.
- [package]: Bump `oxfmt` to v.0.84.0.
- [package]: Bump `oxlint` to v.1.99.0.
- [package]: Bump `oxlint-tsgolint` to v.7.1.2000.
- [package]: Bump `node-ansi-logger` to v.3.3.3.
- [package]: Bump `node-persist-manager` to v.2.1.3.
- [package]: Bump `@vitest/coverage-v8` to v.5.1.2.
- [package]: Bump `vitest` to v.5.1.2.
- [agents]: Update `.agents/README.md` to v.1.0.9.
- [agents]: Update `.agents/rules/chip-tests.instructions.md`, `.claude/rules/chip-tests/chip-tests.instructions.md` and `.github/instructions/chip-tests/chip-tests.instructions.md` to v.1.0.2.
- [agents]: Update `.agents/rules/matterbridge.instructions.md`, `.claude/rules/matterbridge/matterbridge.instructions.md` and `.github/instructions/matterbridge/matterbridge.instructions.md` to v.1.0.4.
- [agents]: Update `.agents/rules/plugin-frontend.instructions.md`, `.claude/rules/plugin-frontend/plugin-frontend.instructions.md` and `.github/instructions/plugin-frontend/plugin-frontend.instructions.md` to v.1.0.3.
- [agents]: Update `.agents/rules/testing.instructions.md`, `.claude/rules/testing/testing.instructions.md` and `.github/instructions/testing/testing.instructions.md` to v.1.0.9.
- [agents]: Update `.agents/skills/verify-agent-context/SKILL.md`, `.claude/skills/verify-agent-context/SKILL.md` and `.github/skills/verify-agent-context/SKILL.md` to v.1.0.6.
- [agents]: Update `.antigravity/settings.json` to v.1.0.6.
- [agents]: Update `.claude/settings.json` to v.1.0.13.
- [codex]: Update `.codex/rules/default.rules` to v.1.0.8.
- [config]: Remove `.github/agents/matterbridge.agent.md`.
- [workflows]: Update `.github/workflows/build.yml` to v.2.0.8.
- [workflows]: Update `.github/workflows/codecov.yml` to v.2.0.8.
- [workflows]: Update `.github/workflows/codeql.yml` to v.2.0.0.
- [workflows]: Update `.github/workflows/publish.yml` to v.2.0.7.
- [config]: Update `.gitignore` to v.1.0.5.
- [config]: Update `.oxfmtrc.json` to v.1.2.0.
- [config]: Update `.oxlintrc.json` to v.1.2.1.
- [vscode]: Update `.vscode/extensions.json` to v.1.0.6.
- [config]: Update `SHARED-AGENTS.md` to v.1.0.3.
- [styleguide]: Update `STYLEGUIDE.md` to v.1.2.0.
- [config]: Update `vitest.config.ts` to v.2.0.9.
- [config]: Update `.github/agents/matterbridge-no-delegate.agent.md` to v.1.0.1.
- [config]: Update `.github/agents/matterbridge-orchestrator.agent.md` to v.1.0.2.
- [workflows]: Add `.github/workflows/badges.yml`.
- [scripts]: Update `scripts/badges.mjs` to v.1.0.2.
- [package]: Bump `typescript` to v.7.1.2.
- [agents]: Add `.agents/skills/chip-tool/SKILL.md`, `.claude/skills/chip-tool/SKILL.md` and `.github/skills/chip-tool/SKILL.md` v.1.0.0.
- [agents]: Add `.agents/skills/chip-tool/scripts/preflight.mjs`.
- [agents]: Remove `.github/copilot-instructions.md`.
- [agents]: Remove `CLAUDE.md`.
- [agents]: Remove `GEMINI.md`.

<a href="https://www.buymeacoffee.com/luligugithub"><img src="https://matterbridge.io/assets/bmc-button.svg" alt="Buy me a coffee" width="80"></a>

## [1.0.1] - 2026-10-23

### Breaking changes

- [matterbridge]: Require matterbridge v.3.11.0 with matter v.1.6.1.
- [node]: Drop Node.js 20 support, matching matterbridge v.3.11.0. Supported versions are Node.js 22.13, 24 and 26.

### Added

- [agents]: Add the Copilot `Matterbridge` custom agent (`.github/agents/matterbridge.agent.md`) that works without subagents.

### Changed

- [agents]: Update the shared agent setup: `AGENTS.md`, `CLAUDE.md` and `.github/copilot-instructions.md` to v.1.0.7, `GEMINI.md` to v.1.0.1 and `.agents/README.md` to v.1.0.4.
- [agents]: Update the `testing` rules to v.1.0.7, the `matterbridge` rules to v.1.0.3 and the `verify-agent-context` skill to v.1.0.5.
- [agents]: Update `.claude/settings.json` to v.1.0.9, `.antigravity/settings.json` to v.1.0.6 and `.codex/rules/default.rules` to v.1.0.7.
- [vscode]: Update `.vscode/settings.json` to v.1.0.16.
- [vscode]: Add Bundle, Minify, Obfuscate, Pack and Docker install tasks to `.vscode/tasks.json`.
- [scripts]: Update `scripts/deep-clean.mjs` and `scripts/prepublish-clean.mjs` to v.2.1.0: also remove `tmp/` and `bun.lock`.
- [package]: Run `checkDependencies` and `updateDependencies` with `npx npm-check-updates@latest`.
- [package]: Bump `oxfmt` to v.0.74.0.
- [package]: Bump `oxlint` to v.1.89.0.

### Fixed

- [webrtc]: Close the WebRTC sessions of the plugin devices on shutdown.

<a href="https://www.buymeacoffee.com/luligugithub"><img src="https://matterbridge.io/assets/bmc-button.svg" alt="Buy me a coffee" width="80"></a>

## [1.0.0] - 2026-10-16

### Breaking changes

- [matterbridge]: Require matterbridge v.3.10.14 with matter v.1.6.0.

### Added

- [config]: Add a Linux-only button to install ffmpeg on demand with frontend status notifications.
- [platform]: Install ffmpeg on start also in a container started without `--docker` (e.g. a dev container), as root or with passwordless sudo.
- [camera]: Add manually configured RTSP cameras with per-camera resolution, bitrate, audio, preview, and Docker ffmpeg installation.
- [devcontainer]: Add [`Dev Container`](.devcontainer/README.md) v.2.2.0 with dual Node and Bun runtime support.
- [agents]: Add a [`shared setup`](.agents/README.md) for all agents: OpenAI Codex, Claude Code, GitHub Copilot and Google Gemini / Antigravity.
- [agents]: Add [`commit message instructions`](.github/commit-message-instructions.md) v.1.0.0 for the VS Code Copilot "Generate Commit Message" button (Conventional Commits).
- [scripts]: Add `scripts/bun-bundle.mjs` for Bun JavaScript and declaration bundles with workspace, production, watch and dry-run support.

### Changed

- [config]: Rename automatic ffmpeg installation to `autoInstallFfmpeg` and the manual install action to `installFfmpeg`.
- [camera]: Initialize missing per-camera resolution and bitrate settings to `auto` and `1000`.
- [test]: Migrate tests from `matterbridge/vitest-utils` to the unified `matterbridge/test-utils`.
- [vscode]: Update `.vscode/settings.json` to v.1.0.15: configure commit message instructions, exclude templates from Vitest discovery and refine terminal command approvals.
- [agents]: Update `.antigravity/settings.json` to v.1.0.5: allow read-only Git commands.
- [gitignore]: Update `.gitignore` to v.1.0.5: ignore `tmp/`, `.DS_Store` and Windows `Zone.Identifier` files.
- [lint]: Update `.oxlintrc.json` and `.oxfmtrc.json` to v.1.1.0: align shared ignore patterns.
- [vitest]: Replace `vite.config.ts` with `vitest.config.ts` v.2.0.8 and update test and coverage exclusions.
- [styleguide]: Update [`STYLEGUIDE.md`](STYLEGUIDE.md) to v.1.1.0: align it with the lint and format config and add the Commit Messages and Changelog sections.
- [scripts]: Update `scripts/clean.mjs` and `scripts/deep-clean.mjs` to v.2.0.0: log removed paths, add dry-run support and expose importable entry points.
- [scripts]: Update release, download, Git status, Git sync, prepublish, pruning, workflow cleanup and version helpers to v.2.0.0 with CLI previews and importable entry points.
- [package]: Remove unsupported npm flags from `bun link` in `softReset:bun`.
- [package]: Upgrade package.
- [package]: Bump `node-ansi-logger` to v.3.3.1.
- [package]: Bump `node-persist-manager` to v.2.1.1.
- [package]: Bump `oxfmt` to v.0.73.0.
- [package]: Bump `oxlint` to v.1.88.0.
- [package]: Bump `oxlint-tsgolint` to v.7.0.2004.
- [package]: Bump `vitest` to v.5.0.4.
- [package]: Bump `@vitest/coverage-v8` to v.5.0.4.
- [package]: Bump `@types/node` to v.26.6.5.
- [package]: Bump `typescript` to v.7.0.2.

<a href="https://www.buymeacoffee.com/luligugithub"><img src="https://matterbridge.io/assets/bmc-button.svg" alt="Buy me a coffee" width="80"></a>

## [0.0.2] - 2026-08-20

- First release.

### Breaking changes

- [matterbridge]: Require matterbridge v.3.10.5 with matter v.1.6.0.

### Added

- [chip]: Add chip-test toolchain agents instruction and chip-test runner.
- [devcontainer]: Add Dev Container (Bun and Node) v.2.0.0.
- [frontend]: Add plugin-frontend agents instructions.

### Changed

- [package]: Bump `oxfmt` to v.0.63.0.
- [package]: Bump `oxlint` to v.1.78.0.
- [package]: Bump `@types/node` to v.26.2.0.

<a href="https://www.buymeacoffee.com/luligugithub"><img src="https://matterbridge.io/assets/bmc-button.svg" alt="Buy me a coffee" width="80"></a>
