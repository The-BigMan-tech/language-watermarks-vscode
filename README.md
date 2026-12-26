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

When you jump between two similar languages under the same color theme (like JavaScript and TypeScript, or C and Go), the syntax highlighting can look almost identical at a glance. This forces you to pause and creates a mental context switch every time you change tabs. `watermarks.css` adds a quiet visual cue so you immediately know which language you are working in, without changing your theme or adding extra UI chrome.

### Who It Is For

- Maintainers working across polyglot repositories.
- Developers who frequently juggle two or more similar programming languages.
  

## How to Use It 🔧

### 1. Prerequisites

- A recent version of VS Code (tested on `1.151.1` and `1.130.0`).
- A dark theme is recommended, since the watermark colors were tuned for dark canvases.
- A CSS loader extension such as **Custom CSS and JS Loader** (the only loader tested with this setup).

### 2. Setup Steps

1. Download `watermarks.css` from the latest [GitHub Release](https://github.com/The-BigMan-tech/language-watermarks-vscode/releases).
   
2. Add the local `file:///` path to your VS Code `settings.json`:

   ```json
   "vscode_custom_css.imports": [
        "file:///path/to/language-watermarks-vscode/watermarks.css"
   ]
   ```

3. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`), run **Enable Custom CSS and JS**, and restart VS Code.
   
4. Install the relevant language extensions or servers when needed. Most rules rely on language identifiers (`data-mode-id`), which require VS Code to register those IDs first.

### 3. Customization

- **Variables and styling:** Edit the custom properties under `:root` in `watermarks.css`. Individual rules can also define their own overrides on top of the `:root` defaults.
  
- **Replacing icons:** Find the target language rule and replace the value inside `url(...)` with a Base64-encoded image string.

### 4. Supported Languages & Files

This repository already did the hunt for icons, color tuning, and Base64 encoding across 60+ targets. Here is what is available:

| Language / Target | Language ID / File Pattern | Example Filenames |
| :--- | :--- | :--- |
| HTML5 | data-mode-id: html | index.html |
| CSS3 | data-mode-id: css | styles.css |
| SCSS / Sass | data-mode-id: scss, sass | styles.scss, main.sass |
| Markdown | data-mode-id: markdown | README.md |
| MDX | data-mode-id: mdx | docs.mdx |
| JavaScript | data-mode-id: javascript | app.js |
| TypeScript | data-mode-id: typescript | index.ts |
| React | data-mode-id: javascriptreact, typescriptreact | App.jsx, App.tsx |
| Vue | data-mode-id: vue | App.vue |
| Svelte | data-mode-id: svelte | App.svelte |
| Astro | data-mode-id: astro | Page.astro |
| SolidJS | file-pattern: *.solid.jsx, *.solid.tsx | counter.solid.tsx |
| Angular Component | file-pattern: *.component.ts | app.component.ts |
| Python | data-mode-id: python | main.py |
| Go | data-mode-id: go | main.go |
| Java | data-mode-id: java | Main.java |
| Rust | data-mode-id: rust | main.rs |
| C | data-mode-id: c | main.c |
| C++ | data-mode-id: cpp | main.cpp |
| Assembly | file-pattern: *.asm, *.s, *.nasm | boot.asm, entry.s, kernel.nasm |
| C# | data-mode-id: csharp | Program.cs |
| PHP | data-mode-id: php | index.php |
| Ruby | data-mode-id: ruby | app.rb |
| GNU Bash | data-mode-id: shellscript | build.sh |
| Kotlin | data-mode-id: kotlin | Main.kt |
| Swift | data-mode-id: swift | ContentView.swift |
| Dart | data-mode-id: dart | main.dart |
| Lua | data-mode-id: lua | init.lua |
| Luau | data-mode-id: luau | server.luau |
| Teal | data-mode-id: teal | module.tl |
| Gleam | data-mode-id: gleam | main.gleam |
| R | data-mode-id: r | analysis.R |
| Zig | data-mode-id: zig | main.zig |
| Elixir | data-mode-id: elixir | mix.exs |
| Scala | data-mode-id: scala | Main.scala |
| Haskell | data-mode-id: haskell | Main.hs |
| Clojure | data-mode-id: clojure | core.clj |
| Perl | data-mode-id: perl | script.pl |
| Prolog | data-mode-id: prolog | rules.pl |
| PowerShell | data-mode-id: powershell | setup.ps1 |
| Julia | data-mode-id: julia | script.jl |
| Solidity | data-mode-id: solidity | Token.sol |
| GD Script | data-mode-id: gdscript | player.gd |
| Odin | data-mode-id: odin | main.odin |
| Nim | data-mode-id: nim | main.nim |
| D | file-pattern: *.d | app.d |
| C3 | data-mode-id: c3 | main.c3 |
| Goose | data-mode-id: goose | flow.goose |
| SQL | data-mode-id: sql | query.sql |
| MySQL | file-pattern: *.mysql.sql | query.mysql.sql |
| PostgresSQL | file-pattern: *.pg.sql, *.pgsql.sql | schema.pg.sql, seed.pgsql.sql |
| SQLite | file-pattern: *.sqlite.sql | local.sqlite.sql |
| Prisma | data-mode-id: prisma | schema.prisma |
| GraphQL | data-mode-id: graphql | schema.graphql |
| JSON | data-mode-id: json, jsonc | data.json, settings.jsonc |
| YAML | data-mode-id: yaml | config.yaml |
| TOML | data-mode-id: toml | Cargo.toml |
| Dockerfile | data-mode-id: dockerfile | Dockerfile |
| Terraform | data-mode-id: terraform | main.tf |
| KCL | data-mode-id: KCL | main.k |
| Docker Compose | data-mode-id: dockercompose | compose.yaml |
| package.json | file-pattern: */package.json | package.json |
| tsconfig.json | file-pattern: */tsconfig.json | tsconfig.json |
| .ENV | file-pattern: */.env* | .env, .env.local |
| Vite config files | file-pattern: */vite.config.* | vite.config.ts |
| NextJS config files | file-pattern: */next.config.* | next.config.mjs |

## Suggestions & Issues 💬

Pull requests are disabled to keep `watermarks.css` diffs clean and centrally reviewed.

- **Request a watermark:** Leave a comment in the [watermark requests discussion](https://github.com/The-BigMan-tech/language-watermarks-vscode/discussions/1) after reading its format rules.
  
- **Rendering bugs:** If an icon renders incorrectly on a recent stable version of VS Code, open an [Issue](https://github.com/The-BigMan-tech/language-watermarks-vscode/issues) with your VS Code version and reproduction details. Issues on outdated VS Code versions or Insiders builds may be closed.


## Credits & Disclaimer ⚖️

Releasing this repository under the MIT License does not mean every embedded icon is MIT-licensed. Check the comments in `watermarks.css` for per-icon attribution details, as licenses for some icons could not be verified.
