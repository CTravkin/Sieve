# Sieve

Sieve filters files and folders before Obsidian indexes a vault. It keeps generated files, dependency trees and other unwanted content out of the file explorer, search and metadata index, without moving or deleting the original files.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../Assets/settings-dark.png">
  <img src="../Assets/settings-light.png" alt="Sieve settings with rules that keep notes in build folders, hide generated files and name the vault Knowledge base">
</picture>

## Features

- **Early filtering.** Skip entire folders during indexing to reduce scanning in large vaults.
- **Filter rules.** Use Syncthing-compatible patterns, make exceptions and share rules across vaults with `#include`.
- **Vault names.** Give a vault a display name in Obsidian without renaming its folder or changing its ID.
- **Recovery.** Sieve checks rules before saving and keeps a copy of the previous working configuration.
- **Offline help.** Settings and syntax help are available in English and Russian.

### Limitations

- Sieve needs to start before Obsidian builds the index. Reopen the vault after enabling or disabling the plugin.
- If Sieve cannot load the saved rules, it tries the previous working configuration. If neither works or the Obsidian version prevents early filtering, the vault opens unfiltered and Sieve shows a notice.
- On mobile, the vault switcher can read custom names for other vaults only if they use the standard `.obsidian` configuration folder.

## Platforms

Requires Obsidian 1.14.4 or later. The plugin has been tested on Windows and its filter rules have been checked against Syncthing on Linux. macOS, iOS and Android have not been tested on devices.

## Data access

Sieve works locally without network requests or telemetry. To show vault names, it reads Sieve settings in other vaults. It writes only its own settings and one recovery copy.

Files referenced by `#include` can be outside the vault. The recovery copy stores their contents without encryption so it can restore the previous rules even if those files disappear.

## Operations

### Installation

**From Obsidian.** Open **Settings → Community plugins** and enable community plugins if prompted. Select **Browse**, find [Sieve](https://community.obsidian.md/plugins/sieve), then select **Install** and **Enable**.

**From GitHub.** Download the Sieve ZIP from [Releases](https://github.com/CTravkin/Sieve/releases). Extract the `sieve` folder into `<vault>/.obsidian/plugins/`, using your custom configuration folder if applicable. Enable Sieve under **Settings → Community plugins**.

Reopen the vault to start filtering. When updating manually, keep `data.json` and `data.previous.json`.

### Usage

Open **Settings → Sieve** and enter one rule per line. The first matching rule wins. Put exceptions above the rules they override.

```text
!keep.tmp
*.tmp
node_modules
/build
**/cache
```

This keeps `keep.tmp` visible and hides other temporary files. It excludes `node_modules` and `cache` at any depth, but only excludes `build` at the vault root.

Choose **Save** and reload the vault to apply the rules. If you postpone the reload, the current rules stay active until the next opening. Closing settings discards unsaved edits.

To use the folder name again, clear **Vault display name** and save.

### Build

Use a Git checkout with Node.js 22.13 or later and npm. Run these commands from `Plugin/`.

```sh
npm ci
npm run build
```

The plugin files appear in `Builds/sieve/` at the repository root.

For a verified ZIP, commit your changes first, then build from a clean working tree. From `Plugin/`, run the following in PowerShell 7.

```powershell
./scripts/package.ps1
```

The archive is saved as `Builds/Sieve X.Y.Z (build N).zip`.

### Verification

Run the checks from `Plugin/`. The Syncthing comparison requires Go 1.27.0. The full packaging suite requires Windows and PowerShell 7.

```sh
npm run check
npm run lint
npm run typecheck
npm run test:regression
npm run test:core
npm run test:oracle
npm run test:package
```

## Branches

| Branch | Purpose |
| --- | --- |
| `dev` | Development |
| `release` | Default branch for published versions |

## Links

- [Filter syntax](../Docs/Syntax.en.md) · [Русский](../Docs/Syntax.ru.md)
- [NOTICE](../NOTICE)
