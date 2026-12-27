# language-watermarks-vscode

Subtle, per-language watermark icons for your VS Code editor canvas, giving you effortless peripheral context when switching between similar languages under the same color theme.

![Per-language watermark icons in VS Code](./preview.png)

## Table of Contents 📑

- [Introduction](#introduction-)
  - [What It Does](#what-it-does)
  - [Why This Exists](#why-this-exists)
  - [Who It Is For](#who-it-is-for)
- [How to Use It](#how-to-use-it-)
  - [1. Prerequisites](#1-prerequisites)
  - [2. Setup Steps](#2-setup-steps)
  - [3. Customization](#3-customization)
  - [4. Supported Languages & Files](#4-supported-languages--files)
- [Suggestions & Issues](#suggestions--issues-)
- [Credits & Disclaimer](#credits--disclaimer-️)

## Introduction 📖

### What It Does

Places a low-opacity icon for the active file's language in the bottom-right corner of the VS Code editor canvas.

### Why This Exists

When you jump between similar languages under the same color theme (like JavaScript and TypeScript, or C and Go), syntax highlighting can look almost identical at a glance, forcing a brief pause on every tab switch. This project adds a quiet visual cue so you immediately know which file or language you are in, without swapping themes or adding UI clutter. 

### Who It Is For

- Maintainers working across polyglot repositories.
- Developers who frequently juggle two or more similar programming languages.
- Tutors who want to show which language is active without having to edit their videos.
  
## How to Use It 🔧

### 1. Prerequisites

- A recent version of VS Code (tested on `1.151.1` and `1.130.0`).
- A dark theme is recommended, since the watermark colors were tuned for dark canvases.
- A CSS loader extension such as **Custom CSS and JS Loader** (the only loader tested with this setup).

### 2. Setup Steps

1. Download the source code from the latest [GitHub Release](https://github.com/The-BigMan-tech/language-watermarks-vscode/releases), extract it, and pull out the `watermarks.css` file.
   
2. Add the local `file:///` path to your VS Code `settings.json`:

   ```json
   "vscode_custom_css.imports": [
     "file:///path/to/language-watermarks-vscode/watermarks.css"
   ]
   ```

3. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`), run **Enable Custom CSS and JS**, and restart VS Code.
   
4. `watermarks.css` matches your active file by language ID (`data-mode-id`) or file pattern (`data-uri`). If a rule in the [table](#4-supported-languages--files) uses a language ID and VS Code has not registered it yet, install the relevant language extension or server.
   
### 3. Customization

- **Variables and styling:** Edit the custom properties under `:root` in `watermarks.css`. Individual rules can also define their own overrides on top of the `:root` defaults.
- **Replacing icons:** Find the target language rule and replace the value inside `url(...)` with a Base64-encoded image string.

### 4. Supported Languages & Files

This repository already did the hunt for icons, color tuning, and Base64 encoding across 80+ targets. Here is what is available:

| Language / Target | Language ID / File Pattern | Example Filenames |
| :--- | :--- | :--- |
| HTML5 | language id: html | index.html |
| CSS3 | language id: css | styles.css |
| SCSS / Sass | language id: scss, sass | styles.scss, main.sass |
| Markdown | language id: markdown | README.md |
| MDX | language id: mdx | docs.mdx |
| JavaScript | language id: javascript | app.js |
| TypeScript | language id: typescript | index.ts |
| React | language id: javascriptreact, typescriptreact | App.jsx, App.tsx |
| Vue | language id: vue | App.vue |
| Svelte | language id: svelte | App.svelte |
| Astro | language id: astro | Page.astro |
| SolidJS | file-pattern: *.solid.jsx, *.solid.tsx | counter.solid.tsx |
| Angular Component | file-pattern: *.component.ts | app.component.ts |
| Python | language id: python | main.py |
| Go | language id: go | main.go |
| Java | language id: java | Main.java |
| Rust | language id: rust | main.rs |
| C | language id: c | main.c |
| C++ | language id: cpp | main.cpp |
| Assembly | file-pattern: *.asm, *.s, *.nasm | boot.asm, entry.s, kernel.nasm |
| C# | language id: csharp | Program.cs |
| PHP | language id: php | index.php |
| Ruby | language id: ruby | app.rb |
| GNU Bash | language id: shellscript | build.sh |
| Kotlin | language id: kotlin | Main.kt |
| Swift | language id: swift | ContentView.swift |
| Dart | language id: dart | main.dart |
| Crystal | language id: crystal | main.cr |
| Lua | language id: lua | init.lua |
| Luau | language id: luau | server.luau |
| Teal | language id: teal | module.tl |
| Gleam | language id: gleam | main.gleam |
| R | language id: r | analysis.R |
| Zig | language id: zig | main.zig |
| Elixir | language id: elixir | mix.exs |
| Scala | language id: scala | Main.scala |
| Haskell | language id: haskell | Main.hs |
| Clojure | language id: clojure | core.clj |
| Perl | language id: perl | script.pl |
| Prolog | language id: prolog | rules.pl |
| PowerShell | language id: powershell | setup.ps1 |
| Julia | language id: julia | script.jl |
| Solidity | language id: solidity | Token.sol |
| GD Script | language id: gdscript | player.gd |
| Odin | language id: odin | main.odin |
| Nim | language id: nim | main.nim |
| D | file-pattern: *.d | app.d |
| C3 | language id: c3 | main.c3 |
| Goose | language id: goose | flow.goose |
| SQL | language id: sql | query.sql |
| MySQL | file-pattern: *.mysql.sql | query.mysql.sql |
| PostgresSQL | file-pattern: *.pg.sql, *.pgsql.sql | schema.pg.sql, seed.pgsql.sql |
| SQLite | file-pattern: *.sqlite.sql | local.sqlite.sql |
| Prisma | language id: prisma | schema.prisma |
| GraphQL | language id: graphql | schema.graphql |
| JSON | language id: json, jsonc | data.json, settings.jsonc |
| YAML | language id: yaml | config.yaml |
| TOML | language id: toml | Cargo.toml |
| Dockerfile | language id: dockerfile | Dockerfile |
| Terraform | language id: terraform | main.tf |
| KCL | language id: KCL | main.k |
| Docker Compose | language id: dockercompose | compose.yaml |
| package.json | file-pattern: */package.json | package.json |
| tsconfig.json | file-pattern: */tsconfig.json | tsconfig.json |
| .ENV | file-pattern: */.env* | .env, .env.local |
| Vite config files | file-pattern: */vite.config.* | vite.config.ts |
| NextJS config files | file-pattern: */next.config.* | next.config.mjs |
| XML | language id: xml | config.xml |
| CSV | language id: csv | data.csv |
| TSV | language id: tsv | data.tsv |
| INI | language id: ini | config.ini |
| Properties | language id: properties | app.properties |
| .gitignore | file-pattern: */.gitignore | .gitignore |
| SVG | file-pattern: *.svg | icon.svg |
| Makefile | language id: makefile | Makefile |
| CMake | language id: cmake | CMakeLists.txt |
| Mojo | language id: mojo | main.mojo |
| OCaml | language id: ocaml | main.ml |
| Erlang | language id: erlang | server.erl |
| ESLint config files | file-pattern: */eslint.config.* | eslint.config.mjs |
| CODEOWNERS file | file-pattern: *CODEOWNERS* | CODEOWNERS |
| Nix | language id: nix | flake.nix |
| MongoDB Playground | file-pattern: *.mongodb.js | query.mongodb.js |
| pyproject.toml | file-pattern: */pyproject.toml | pyproject.toml |
| go.mod | file-pattern: */go.mod | go.mod |

> **Note:** In `watermarks.css`, language IDs are matched via `data-mode-id` and file patterns via `data-uri`.

## Suggestions & Issues 💬

Pull requests are disabled to keep `watermarks.css` diffs clean.

- **Request a watermark:** Leave a comment in the [watermark requests discussion](https://github.com/The-BigMan-tech/language-watermarks-vscode/discussions/1) after reading its format rules.
- **Rendering bugs:** If an icon renders incorrectly on a recent stable version of VS Code, open an [Issue](https://github.com/The-BigMan-tech/language-watermarks-vscode/issues) with your VS Code version and reproduction details. Issues on outdated VS Code versions or Insiders builds may be closed.

## Credits & Disclaimer ⚠️

Releasing this repository under the MIT License does not mean every embedded icon is covered by MIT. Check the comments in `watermarks.css` for per-target attribution, license notes, and modifications; treat entries with unverified or restrictive licenses as local/personal-use only and verify terms before redistributing, and note that this repository does not have any official endorsement from the sources of the icons.
