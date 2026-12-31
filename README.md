# Sieve

Sieve filters files and folders before Obsidian indexes a vault. It keeps generated files, dependency trees and other unwanted content out of the file explorer, search and metadata index, without moving or deleting the original files.

## Features

- **Early filtering.** Skip entire folders during indexing to reduce scanning in large vaults.
- **Filter rules.** Use Syncthing-compatible patterns, make exceptions and share rules across vaults with `#include`.
- **Vault names.** Give a vault a display name in Obsidian without renaming its folder or changing its ID.
- **Recovery.** Sieve checks rules before saving and keeps a copy of the previous working configuration.
- **Offline help.** Settings and syntax help are available in English and Russian.

## System requirements

Obsidian 1.14.4 or later. Sieve has been tested in Obsidian on Windows. The rule engine has also been compared with Syncthing on Linux. Device testing does not cover macOS, iOS or Android.

### Limitations

- Sieve must start before indexing. Reopen the vault after enabling or disabling the plugin.
- On mobile, the vault switcher can read display names for other vaults only when they use the standard `.obsidian` configuration folder.

## Installation

**From Obsidian.** Open **Settings → Community plugins** and enable community plugins if prompted. Select **Browse**, find [Sieve](https://community.obsidian.md/plugins/sieve), then select **Install** and **Enable**.

**From GitHub.** Download the Sieve ZIP from [Releases](https://github.com/CTravkin/Sieve/releases). Extract the `sieve` folder into `<vault>/.obsidian/plugins/`, substituting your custom configuration folder if needed. Enable Sieve under **Settings → Community plugins**.

Reopen the vault to start filtering.

## Data

Sieve works locally without network requests or telemetry. It reads Sieve settings in other vaults to display their names. It writes only its settings and a recovery copy. Filtering leaves your files in place and does not restrict access to them outside Obsidian.

**Included files.** A rule can reference a file outside the vault with `#include`. The recovery copy stores the included text without encryption so it can restore the rules if the original disappears.

## Usage

### Setup

Open **Settings → Sieve** and enter one rule per line. The first matching rule wins. Place exceptions above the patterns they override. The built-in help covers the full syntax in [English](Docs/Syntax.en.md) and [Russian](Docs/Syntax.ru.md).

Select **Save** and reload the vault. If you postpone the reload, the old rules stay active until the next opening. Closing settings discards unsaved edits.

Set **Vault display name** to distinguish vaults with similar names. Clear the field and save to use the folder name again.

### Examples

```text
!keep.tmp
*.tmp
node_modules
/build
**/cache
```

This keeps `keep.tmp` visible and hides other temporary files. It excludes `node_modules` and `cache` at any depth, but only excludes `build` at the vault root.

### Updates and removal

Keep `data.json` and `data.previous.json` when updating manually. Reopen the vault after disabling Sieve to rebuild the index without its filters.

### Troubleshooting

If Sieve cannot load the saved rules, it tries the previous working copy. If both copies fail or Obsidian prevents early filtering, the vault opens unfiltered and Sieve displays a notice.

## Development

### Requirements

Use a Git checkout, Node.js 22.13 or later and npm. Run the commands below from `Plugin/`.

### Environment setup

```sh
npm ci
```

### Build

```sh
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
npm test
npm run typecheck
npm run test:regression
npm run test:core
npm run test:oracle
npm run test:package
```

## Branches

| Branch | Purpose |
|---|---|
| `dev` | Development |
| `release` | Default branch for published versions |

## Credits and licenses

Sieve uses the [Mozilla Public License 2.0](LICENSE). See [NOTICE](NOTICE) for third-party components and their licenses.
