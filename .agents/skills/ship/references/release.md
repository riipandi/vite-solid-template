# Release

A release of this template is four things: the `version` in `package.json`, a `CHANGELOG.md` section, a `vX.Y.Z` tag, and a GitHub release. Nothing is packaged or published elsewhere (the package is `private`, version `0.0.0` until the first release). If a release workflow is added later (`.github/workflows/`), re-read it before a release: it wins over this file.

## Version

The project is before 1.0 (`version` in `package.json`). The bump comes from `CHANGELOG.md` `## [Unreleased]`:

| `[Unreleased]` holds                                                     | Bump  | Example        |
| ------------------------------------------------------------------------ | ----- | -------------- |
| Any `### Added`, `### Changed`, `### Removed`, or `### Deprecated` entry | minor | 0.1.0 -> 0.2.0 |
| Only `### Fixed` or `### Security`                                       | patch | 0.2.0 -> 0.2.1 |
| A breaking change after 1.0                                              | major | 1.4.2 -> 2.0.0 |

The first release from `0.0.0` is `0.1.0` unless the owner says otherwise. The owner's `patch`, `minor`, or `major` wins. The version is `X.Y.Z`; the tag is `vX.Y.Z`.

## No release when

- No commit since the last tag touches a shipped path (`src/`, `public/`, `.storybook/stories/design-system.mdx`, `package.json`, `pnpm-lock.yaml`, `vite.config.ts`, `tsconfig*.json`, `oxlint.config.ts`, `.oxfmtrc.json`).
- The tag `vX.Y.Z` already exists (`git ls-remote --tags origin vX.Y.Z`): the work is already released; report it.
- The owner said `no-release`.

Say which reason applied.

## Steps

1. **Branch.** From the updated default branch: `git switch -c release/vX.Y.Z`.
2. **Version.** Set `"version": "X.Y.Z"` in `package.json` (an edit that may ask for permission). No lockfile change follows: pnpm does not record the root version in `pnpm-lock.yaml`.
3. **Changelog.** Under `## [Unreleased]`, insert `## [X.Y.Z] - YYYY-MM-DD` (today, from `date +%F`) with a one-sentence lead that names the release's main changes, and move the entries under it; leave `## [Unreleased]` empty above. At the bottom: `[Unreleased]: https://github.com/riipandi/vite-solid-template/compare/vX.Y.Z...HEAD` and a new `[X.Y.Z]: …/compare/v<previous>...vX.Y.Z` line (for the first release, `…/releases/tag/vX.Y.Z`). The GitHub release publishes this section as its notes, so it must read on its own.
4. **Gate and commit.** The gate (`pnpm typecheck`, `pnpm check`, `pnpm test`, `pnpm build`), then commit `package.json` and `CHANGELOG.md` as `chore(release): X.Y.Z` with the trailer.
5. **PR and merge.** Push, open `chore(release): X.Y.Z` with a one-line body naming the PRs it releases, wait for CI (or note that none exists), merge (SKILL.md steps 5 to 8).
6. **Tag.** `git switch <default> && git pull --ff-only`, confirm `grep -m1 '"version"' package.json` shows `X.Y.Z`, then `git tag vX.Y.Z && git push origin vX.Y.Z`. Never delete or move a pushed tag without asking the owner.
7. **GitHub release.** Extract the `[X.Y.Z]` section of `CHANGELOG.md` (without its heading) into `/tmp/vite-solid-template-notes.md`, then `gh release create vX.Y.Z --verify-tag --title "vX.Y.Z" --notes-file /tmp/vite-solid-template-notes.md`. Add `--prerelease` for a version with a pre-release suffix. If a release workflow exists, let it publish instead and watch it: `gh run list --workflow release --limit 1`, then `gh run watch <id> --exit-status` in the background; on failure read `gh run view <id> --log-failed`.
8. **Verify.** `gh release view vX.Y.Z --json tagName,url,isDraft,isPrerelease` shows the tag, a published (not draft) release, and its URL. `git ls-remote --tags origin vX.Y.Z` shows the tag.

## Distribution

None. The template is used by cloning or "Use this template" on GitHub, so the tag and the release notes are the whole distribution. If a build artifact (`dist/`) is ever attached or deployed, record that channel here and in the owner's docs first.

## Report

The version, the release URL, the tag, what was verified, and what is left for the owner.
