# Sieve

Sieve filters files and folders before Obsidian indexes a vault. It keeps generated files, dependency trees and other unwanted content out of the file explorer, search and metadata index, without moving or deleting the original files.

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

## Links

- [Filter syntax](Docs/Syntax.en.md) · [Русский](Docs/Syntax.ru.md)
- [NOTICE](NOTICE)
