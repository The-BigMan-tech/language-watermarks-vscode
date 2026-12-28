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
- Developers who just want that extra polish in their editor
  
## How to Use It 🔧

### 1. Prerequisites

- A recent version of VS Code (tested on `1.151.1` and `1.130.0`).
- A dark theme is recommended, since the watermark colors were tuned for dark canvases.
- A CSS loader extension such as **Custom CSS and JS Loader** (the only loader tested with this setup).

### 2. Setup Steps

1. Go to a [GitHub Release](https://github.com/The-BigMan-tech/language-watermarks-vscode/releases) and download the `watermarks.css` asset. If it isn't attached to that release, download the source archive, extract it, and pull out `watermarks.css`.
   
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

This repository already did the hunt for icons, color tuning, and Base64 encoding across 90+ targets. Here is what is available:

#### Web, Frontend & Markup

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 1 | HTML5 | language id: html | index.html |
| 2 | CSS3 | language id: css | styles.css |
| 3 | SCSS / Sass | language id: scss, sass | styles.scss, main.sass |
| 4 | Markdown | language id: markdown | README.md |
| 5 | MDX | language id: mdx | docs.mdx |
| 6 | JavaScript | language id: javascript | app.js |
| 7 | TypeScript | language id: typescript | index.ts |
| 8 | React | language id: javascriptreact, typescriptreact | App.jsx, App.tsx |
| 9 | Vue | language id: vue | App.vue |
| 10 | Svelte | language id: svelte | App.svelte |
| 11 | Astro | language id: astro | Page.astro |
| 12 | SolidJS | file-pattern: `*.solid.jsx`, `*.solid.tsx` | counter.solid.tsx |
| 13 | Angular Component | file-pattern: `*.component.ts` | app.component.ts |
| 14 | SVG | file-pattern: `*.svg` | icon.svg |
| 15 | LaTeX | language id: latex | main.tex |

#### Systems, Compiled & Low-Level Languages

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 16 | Go | language id: go | main.go |
| 17 | Rust | language id: rust | main.rs |
| 18 | C | language id: c | main.c |
| 19 | C++ | language id: cpp | main.cpp |
| 20 | Assembly | file-pattern: `*.asm`, `*.s`, `*.nasm` | boot.asm, entry.s, kernel.nasm |
| 21 | C# | language id: csharp | Program.cs |
| 22 | Swift | language id: swift | ContentView.swift |
| 23 | Crystal | language id: crystal | main.cr |
| 24 | Zig | language id: zig | main.zig |
| 25 | Odin | language id: odin | main.odin |
| 26 | Nim | language id: nim | main.nim |
| 27 | D | file-pattern: `*.d` | app.d |
| 28 | C3 | language id: c3 | main.c3 |
| 29 | Mojo | language id: mojo | main.mojo |
| 30 | CUDA C++ | language id: cuda-cpp | kernel.cu, *.cuh |

#### General-Purpose, Scripting & App Languages

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 31 | Python | language id: python | main.py |
| 32 | Java | language id: java | Main.java |
| 33 | PHP | language id: php | index.php |
| 34 | Ruby | language id: ruby | app.rb |
| 35 | Kotlin | language id: kotlin | Main.kt |
| 36 | Dart | language id: dart | main.dart |
| 37 | Lua | language id: lua | init.lua |
| 38 | Luau | language id: luau | server.luau |
| 39 | Teal | language id: teal | module.tl |
| 40 | R | language id: r | analysis.R |
| 41 | Perl | language id: perl | script.pl |
| 42 | Julia | language id: julia | script.jl |
| 43 | Groovy | language id: groovy | Jenkinsfile, *.groovy |
| 44 | Haxe | language id: haxe | Main.hx |

#### Functional, Logic, Web3 & Game Languages

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 45 | Gleam | language id: gleam | main.gleam |
| 46 | Elixir | language id: elixir | mix.exs |
| 47 | Scala | language id: scala | Main.scala |
| 48 | Haskell | language id: haskell | Main.hs |
| 49 | Clojure | language id: clojure | core.clj |
| 50 | Prolog | language id: prolog | rules.pro (map `.pro` to `prolog` via `files.associations`; `.pl` defaults to `perl`) |
| 51 | Solidity | language id: solidity | Token.sol |
| 52 | GD Script | language id: gdscript | player.gd |
| 53 | Goose | language id: goose | flow.goose |
| 54 | OCaml | language id: ocaml | main.ml |
| 55 | Erlang | language id: erlang | server.erl |
| 56 | Elm | language id: elm | Main.elm |

#### Databases & Query Languages

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 57 | SQL | language id: sql | query.sql |
| 58 | MySQL | file-pattern: `*.mysql.sql` | query.mysql.sql |
| 59 | PostgreSQL | file-pattern: `*.pg.sql`, `*.pgsql.sql` | schema.pg.sql, seed.pgsql.sql |
| 60 | SQLite | file-pattern: `*.sqlite.sql` | local.sqlite.sql |
| 61 | Prisma | language id: prisma | schema.prisma |
| 62 | GraphQL | language id: graphql | schema.graphql |
| 63 | MongoDB Playground | file-pattern: `*.mongodb.js` | query.mongodb.js |

#### Data Formats, Shell & Logs

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 64 | GNU Bash | language id: shellscript | build.sh |
| 65 | PowerShell | language id: powershell | setup.ps1 |
| 66 | JSON | language id: json, jsonc | data.json, settings.jsonc |
| 67 | YAML | language id: yaml | config.yaml |
| 68 | TOML | language id: toml | Cargo.toml |
| 69 | XML | language id: xml | config.xml |
| 70 | CSV | language id: csv | data.csv |
| 71 | TSV | language id: tsv | data.tsv |
| 72 | INI | language id: ini | config.ini |
| 73 | Properties | language id: properties | app.properties |
| 74 | Log | language id: log | app.log, debug.log |

#### Infrastructure, Build Systems & Tooling Configs

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 75 | Dockerfile | language id: dockerfile | Dockerfile |
| 76 | Terraform | language id: terraform | main.tf |
| 77 | KCL (Kusion Configuration Language) | language id: KCL | main.k |
| 78 | Docker Compose | language id: dockercompose | compose.yaml |
| 79 | .ENV | language id: dotenv | .env |
| 80 | Vite config files | file-pattern: `*/vite.config.*` | vite.config.ts |
| 81 | NextJS config files | file-pattern: `*/next.config.*` | next.config.mjs |
| 82 | .gitignore | file-pattern: `*/.gitignore` | .gitignore |
| 83 | Makefile | language id: makefile | Makefile |
| 84 | CMake | language id: cmake | CMakeLists.txt |
| 85 | ESLint config files | file-pattern: `*/eslint.config.*`, `*/.eslintrc*` | eslint.config.mjs, .eslintrc |
| 86 | Nix | language id: nix | flake.nix |
| 87 | YAML files under .github | file-pattern: `*/.github/*.yml`, `*/.github/*.yaml` | .github/workflows/ci.yml |
| 88 | Gradle | file-pattern: `*/build.gradle`, `*/build.gradle.kts`, `*/settings.gradle`, `*/settings.gradle.kts` | build.gradle.kts |

#### Manifests, Repo Docs & Governance Files

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 89 | package.json | file-pattern: `*/package.json` | package.json |
| 90 | tsconfig.json | file-pattern: `*/tsconfig.json` | tsconfig.json |
| 91 | CODEOWNERS file | file-pattern: `*/CODEOWNERS` | CODEOWNERS |
| 92 | pyproject.toml | file-pattern: `*/pyproject.toml` | pyproject.toml |
| 93 | go.mod | file-pattern: `*/go.mod` | go.mod |
| 94 | CLAUDE.md | file-pattern: `*/CLAUDE.md` | CLAUDE.md |
| 95 | AGENTS.md | file-pattern: `*/AGENTS.md` | AGENTS.md |
| 96 | LICENSE | file-pattern: `*/LICENSE`, `*/LICENSE.txt`, `*/LICENSE.md` | LICENSE.md |

> **Note:** In `watermarks.css`, language IDs are matched via `data-mode-id` and file patterns via `data-uri`.

## Suggestions & Issues 💬

- **Request a watermark:** Leave a comment in the [watermark requests discussion](https://github.com/The-BigMan-tech/language-watermarks-vscode/discussions/1) after reading its format rules.

- **Rendering bugs:** If an icon renders incorrectly on a recent stable version of VS Code, open an [Issue](https://github.com/The-BigMan-tech/language-watermarks-vscode/issues) with your VS Code version and reproduction details. Issues on outdated VS Code versions or Insiders builds may be closed.

> **Note:** Pull requests are disabled so icon attribution and licensing details can be handled directly by the maintainer.

## Credits & Disclaimer ⚠️

Releasing this repository under the MIT License does not mean every embedded icon is covered by MIT. Check the comments in `watermarks.css` for per-target attribution, license notes, and modifications; treat entries with unverified or restrictive licenses as local/personal-use only and verify terms before redistributing, and note that this repository does not have any official endorsement from the sources of the icons.
