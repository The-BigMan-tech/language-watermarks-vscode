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

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| :--- | :--- | :--- | :--- |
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
| 14 | Python | language id: python | main.py |
| 15 | Go | language id: go | main.go |
| 16 | Java | language id: java | Main.java |
| 17 | Rust | language id: rust | main.rs |
| 18 | C | language id: c | main.c |
| 19 | C++ | language id: cpp | main.cpp |
| 20 | Assembly | file-pattern: `*.asm`, `*.s`, `*.nasm` | boot.asm, entry.s, kernel.nasm |
| 21 | C# | language id: csharp | Program.cs |
| 22 | PHP | language id: php | index.php |
| 23 | Ruby | language id: ruby | app.rb |
| 24 | GNU Bash | language id: shellscript | build.sh |
| 25 | Kotlin | language id: kotlin | Main.kt |
| 26 | Swift | language id: swift | ContentView.swift |
| 27 | Dart | language id: dart | main.dart |
| 28 | Crystal | language id: crystal | main.cr |
| 29 | Lua | language id: lua | init.lua |
| 30 | Luau | language id: luau | server.luau |
| 31 | Teal | language id: teal | module.tl |
| 32 | Gleam | language id: gleam | main.gleam |
| 33 | R | language id: r | analysis.R |
| 34 | Zig | language id: zig | main.zig |
| 35 | Elixir | language id: elixir | mix.exs |
| 36 | Scala | language id: scala | Main.scala |
| 37 | Haskell | language id: haskell | Main.hs |
| 38 | Clojure | language id: clojure | core.clj |
| 39 | Perl | language id: perl | script.pl |
| 40 | Prolog | language id: prolog | rules.pro (map `.pro` to `prolog` via `files.associations`; `.pl` defaults to `perl`) |
| 41 | PowerShell | language id: powershell | setup.ps1 |
| 42 | Julia | language id: julia | script.jl |
| 43 | Solidity | language id: solidity | Token.sol |
| 44 | GD Script | language id: gdscript | player.gd |
| 45 | Odin | language id: odin | main.odin |
| 46 | Nim | language id: nim | main.nim |
| 47 | D | file-pattern: `*.d` | app.d |
| 48 | C3 | language id: c3 | main.c3 |
| 49 | Goose | language id: goose | flow.goose |
| 50 | SQL | language id: sql | query.sql |
| 51 | MySQL | file-pattern: `*.mysql.sql` | query.mysql.sql |
| 52 | PostgreSQL | file-pattern: `*.pg.sql`, `*.pgsql.sql` | schema.pg.sql, seed.pgsql.sql |
| 53 | SQLite | file-pattern: `*.sqlite.sql` | local.sqlite.sql |
| 54 | Prisma | language id: prisma | schema.prisma |
| 55 | GraphQL | language id: graphql | schema.graphql |
| 56 | JSON | language id: json, jsonc | data.json, settings.jsonc |
| 57 | YAML | language id: yaml | config.yaml |
| 58 | TOML | language id: toml | Cargo.toml |
| 59 | Dockerfile | language id: dockerfile | Dockerfile |
| 60 | Terraform | language id: terraform | main.tf |
| 61 | KCL (Kusion Configuration Language) | language id: KCL | main.k |
| 62 | Docker Compose | language id: dockercompose | compose.yaml |
| 63 | package.json | file-pattern: `*/package.json` | package.json |
| 64 | tsconfig.json | file-pattern: `*/tsconfig.json` | tsconfig.json |
| 65 | .ENV | language id: dotenv | .env |
| 66 | Vite config files | file-pattern: `*/vite.config.*` | vite.config.ts |
| 67 | NextJS config files | file-pattern: `*/next.config.*` | next.config.mjs |
| 68 | XML | language id: xml | config.xml |
| 69 | CSV | language id: csv | data.csv |
| 70 | TSV | language id: tsv | data.tsv |
| 71 | INI | language id: ini | config.ini |
| 72 | Properties | language id: properties | app.properties |
| 73 | .gitignore | file-pattern: `*/.gitignore` | .gitignore |
| 74 | SVG | file-pattern: `*.svg` | icon.svg |
| 75 | Makefile | language id: makefile | Makefile |
| 76 | CMake | language id: cmake | CMakeLists.txt |
| 77 | Mojo | language id: mojo | main.mojo |
| 78 | OCaml | language id: ocaml | main.ml |
| 79 | Erlang | language id: erlang | server.erl |
| 80 | ESLint config files | file-pattern: `*/eslint.config.*` | eslint.config.mjs |
| 81 | CODEOWNERS file | file-pattern: `*/CODEOWNERS` | CODEOWNERS |
| 82 | Nix | language id: nix | flake.nix |
| 83 | MongoDB Playground | file-pattern: `*.mongodb.js` | query.mongodb.js |
| 84 | pyproject.toml | file-pattern: `*/pyproject.toml` | pyproject.toml |
| 85 | go.mod | file-pattern: `*/go.mod` | go.mod |
| 86 | CLAUDE.md | file-pattern: `*/CLAUDE.md` | CLAUDE.md |
| 87 | AGENTS.md | file-pattern: `*/AGENTS.md` | AGENTS.md |
| 88 | LICENSE | file-pattern: `*/LICENSE`, `*/LICENSE.txt`, `*/LICENSE.md` | LICENSE.md |
| 89 | YAML files under .github | file-pattern: `*/.github/*.yml`, `*/.github/*.yaml` | .github/workflows/ci.yml | 
| 90 | Groovy | language id: groovy | Jenkinsfile, *.groovy |
| 91 | LaTeX | language id: latex | main.tex |
| 92 | CUDA C++ | language id: cuda-cpp | kernel.cu, *.cuh |
| 93 | Log | language id: log | app.log, debug.log |
| 94 | Haxe | language id: haxe | Main.hx |
| 95 | Elm | language id: elm | Main.elm |
| 96 | Gradle | file-pattern: `*/build.gradle`, `*/build.gradle.kts`, `*/settings.gradle`, `*/settings.gradle.kts` | build.gradle.kts |

> **Note:** In `watermarks.css`, language IDs are matched via `data-mode-id` and file patterns via `data-uri`.

## Suggestions & Issues 💬

- **Request a watermark:** Leave a comment in the [watermark requests discussion](https://github.com/The-BigMan-tech/language-watermarks-vscode/discussions/1) after reading its format rules.

- **Rendering bugs:** If an icon renders incorrectly on a recent stable version of VS Code, open an [Issue](https://github.com/The-BigMan-tech/language-watermarks-vscode/issues) with your VS Code version and reproduction details. Issues on outdated VS Code versions or Insiders builds may be closed.

> **Note:** Pull requests are disabled so icon attribution and licensing details can be handled directly by the maintainer.

## Credits & Disclaimer ⚠️

Releasing this repository under the MIT License does not mean every embedded icon is covered by MIT. Check the comments in `watermarks.css` for per-target attribution, license notes, and modifications; treat entries with unverified or restrictive licenses as local/personal-use only and verify terms before redistributing, and note that this repository does not have any official endorsement from the sources of the icons.
