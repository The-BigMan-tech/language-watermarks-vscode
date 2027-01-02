# language-watermarks-vscode

Subtle, per-language watermark icons for your VS Code editor canvas, giving you a quiet visual cue so you can tell which language you're in.

![Per-language watermark icons in VS Code](./preview.png)

## Table of Contents 📑

- [Introduction](#introduction-)
  - [What It Does](#what-it-does)
  - [Why I Made It](#why-i-made-it)
  - [Who It Is For](#who-it-is-for)
- [Installation](#installation-)
  - [1. Prerequisites](#1-prerequisites)
  - [2. Setup Steps](#2-setup-steps)
  - [3. Supported Languages & Files](#3-supported-languages--files)
  - [4. Customization](#4-customization)
- [Suggestions & Issues](#suggestions--issues-)
- [Trimming the Stylesheet](#trimming-the-stylesheet-)
- [Icon Sources](#icon-sources-)
- [Third-Party Assets & Attribution](#third-party-assets--attribution-️)

## Introduction 📖

### What It Does

Places a low-opacity icon for the active file's language in the bottom-right corner of the VS Code editor canvas.

### Why I Made It

When you jump between similar languages under the same color theme, like JavaScript and TypeScript, syntax highlighting and code structure can look almost identical at a glance, forcing a brief pause on every tab switch. This project adds a quiet visual cue so you immediately know which file or language you are in, without swapping themes or adding UI clutter.

### Who It Is For

- Maintainers working across polyglot repositories.
- Developers who frequently juggle two or more similar programming languages.
- Tutors who want to show which language is active without having to edit their videos.
- Developers who just want that extra polish in their editor
  
## Installation 🔧

### 1. Prerequisites

- A recent version of VS Code (tested on `1.130.0` and `1.151.1`).
- A dark theme is recommended, since the watermark colors were tuned for dark canvases.
- A CSS loader extension such as **Custom CSS and JS Loader** (the only loader tested with this setup).

### 2. Setup Steps

1. Go to a [GitHub Release](https://github.com/The-BigMan-tech/language-watermarks-vscode/releases) and download the `watermarks.css` asset. If it isn't attached to that release, download the source archive, extract it, and pull out `watermarks.css`.
   
2. Add the local `file:///` path to your VS Code `settings.json` under `vscode_custom_css.imports`. An example is:

   ```json
   "vscode_custom_css.imports": [
       "file:///path/to/language-watermarks-vscode/watermarks.css"
   ]
   ```

   > 💡 Replace `path/to/language-watermarks-vscode/watermarks.css` with the actual path to your `watermarks.css` file. Keep the `file:///` prefix and use forward slashes (`/`) rather than Windows backslashes (`\`).

3. Open the Command Palette (`Ctrl+Shift+P` / `Cmd+Shift+P`), run **Enable Custom CSS and JS**, and restart VS Code.
   
4. `watermarks.css` identifies the active file type using its language ID or file pattern. If a file type listed in the [supported languages and files table](#3-supported-languages--files) is matched by its language ID, but VS Code does not yet recognise that language, install the relevant language extension.

> **Tip:** In long files, minimaps extend into the same space where the watermarks are placed and can make the space look cluttered. If that bothers you, try disabling the minimap, enabling minimap auto-hide (`"editor.minimap.autohide": "mouseover"`), or increasing the watermark right offset in `watermarks.css`.

### 3. Supported Languages & Files

This repository has already done the hunting for icons and color tuning across 100+ targets. Here's what's available:

#### Frontend & Markup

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
| 14 | TSRX | file-pattern: `*.tsrx` | app.tsrx |
| 15 | SVG | file-pattern: `*.svg` | icon.svg |

#### Compiled & Low-Level Languages

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 16 | Go | language id: go | main.go |
| 17 | Rust | language id: rust | main.rs |
| 18 | C | language id: c | main.c |
| 19 | C++ | language id: cpp | main.cpp |
| 20 | Assembly | file-pattern: `*.asm`, `*.s`, `*.nasm` | boot.asm, entry.s, kernel.nasm |
| 21 | Swift | language id: swift | ContentView.swift |
| 22 | Crystal | language id: crystal | main.cr |
| 23 | Zig | language id: zig | main.zig |
| 24 | Odin | language id: odin | main.odin |
| 25 | Nim | language id: nim | main.nim |
| 26 | D | file-pattern: `*.d` | app.d |
| 27 | C3 | language id: c3 | main.c3 |
| 28 | Mojo | language id: mojo | main.mojo |
| 29 | CUDA C++ | language id: cuda-cpp | kernel.cu, *.cuh |
| 30 | Goose (the new systems language) | language id: goose | main.goose |

#### General-Purpose & Scripting Languages

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 31 | C# | language id: csharp | Program.cs |
| 32 | Python | language id: python | main.py |
| 33 | Java | language id: java | Main.java |
| 34 | PHP | language id: php | index.php |
| 35 | Ruby | language id: ruby | app.rb |
| 36 | Kotlin | language id: kotlin | Main.kt |
| 37 | Dart | language id: dart | main.dart |
| 38 | Lua | language id: lua | init.lua |
| 39 | Luau | language id: luau | server.luau |
| 40 | Teal | language id: teal | module.tl |
| 41 | R | language id: r | analysis.R |
| 42 | Perl | language id: perl | script.pl |
| 43 | Julia | language id: julia | script.jl |
| 44 | Groovy | language id: groovy | Jenkinsfile, service.groovy |
| 45 | Haxe | language id: haxe | Main.hx |
| 46 | CoffeeScript | language id: coffeescript | app.coffee |

#### Functional & Declarative Languages

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 47 | Gleam | language id: gleam | main.gleam |
| 48 | Elixir | language id: elixir | mix.exs |
| 49 | Scala | language id: scala | Main.scala |
| 50 | Haskell | language id: haskell | Main.hs |
| 51 | Clojure | language id: clojure | core.clj |
| 52 | OCaml | language id: ocaml | main.ml |
| 53 | Erlang | language id: erlang | server.erl |
| 54 | Elm | language id: elm | Main.elm |
| 55 | Prolog | language id: prolog | rules.pro (map `.pro` to `prolog` via `files.associations`; `.pl` defaults to `perl`) |

#### Shells

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 56 | GNU Bash | language id: shellscript | build.sh |
| 57 | PowerShell | language id: powershell | setup.ps1 |

#### Domain-specific Languages

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 58 | GD Script | language id: gdscript | player.gd |
| 59 | Solidity | language id: solidity | Token.sol |
| 60 | Minecraft Function File | file pattern: `*.mcfunction` | load.mcfunction, tick.mcfunction |

#### Databases & Query Languages

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 61 | SQL | language id: sql | query.sql |
| 62 | MySQL | file-pattern: `*.mysql.sql` | query.mysql.sql |
| 63 | PostgreSQL | file-pattern: `*.pg.sql`, `*.pgsql.sql` | schema.pg.sql, seed.pgsql.sql |
| 64 | SQLite | file-pattern: `*.sqlite.sql` | local.sqlite.sql |
| 65 | Prisma | language id: prisma | schema.prisma |
| 66 | GraphQL | language id: graphql | schema.graphql |
| 67 | MongoDB Playground | file-pattern: `*.mongodb.js` | query.mongodb.js |

#### Data Formats, Typesetting & Text based files

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 68 | JSON | language id: json, jsonc | data.json, settings.jsonc |
| 69 | YAML | language id: yaml | config.yaml |
| 70 | TOML | language id: toml | config.toml |
| 71 | XML | language id: xml | config.xml |
| 72 | CSV | language id: csv | data.csv |
| 73 | TSV | language id: tsv | data.tsv |
| 74 | INI | language id: ini | config.ini |
| 75 | Properties | language id: properties | app.properties |
| 76 | Log | language id: log, Log | app.log, debug.log |
| 77 | LaTeX | language id: latex | main.tex |

#### Infrastructure Files

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 78 | Dockerfile | language id: dockerfile | Dockerfile |
| 79 | Terraform | language id: terraform | main.tf |
| 80 | KCL (Kusion Configuration Language) | language id: KCL | main.k |
| 81 | Docker Compose | language id: dockercompose | compose.yaml |
| 82 | .ENV | language id: dotenv | .env |
| 83 | .gitignore | file-pattern: `*/.gitignore` | .gitignore |
| 84 | YAML files under .github | file-pattern: `*/.github/*.yml`, `*/.github/*.yaml` | .github/workflows/ci.yml |

#### Tooling Configs

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 85 | Nix | language id: nix | flake.nix |
| 86 | Gradle | file-pattern: `*/build.gradle`, `*/build.gradle.kts`, `*/settings.gradle`, `*/settings.gradle.kts` | build.gradle.kts |
| 87 | Makefile | language id: makefile | Makefile |
| 88 | CMake | language id: cmake | CMakeLists.txt |
| 89 | Apache HTTP Server config files | file-pattern: `*/.htaccess`, `*/httpd.conf`, `*/apache2.conf`, `*/ports.conf` | .htaccess, httpd.conf, apache2.conf, ports.conf |
| 90 | Vite config files | file-pattern: `*/vite.config.*` | vite.config.ts |
| 91 | ESLint config files | file-pattern: `*/eslint.config.*`, `*/.eslintrc*` | eslint.config.mjs, .eslintrc |
| 92 | NextJS config files | file-pattern: `*/next.config.*` | next.config.mjs |
| 93 | NGINX config files | file-pattern: `*/nginx.conf`, `*/fastcgi_params`, `*/fastcgi.conf`, `*/proxy_params`, `*/scgi_params`, `*/uwsgi_params` | nginx.conf, fastcgi_params, fastcgi.conf, proxy_params, scgi_params, uwsgi_params |
| 94 | EsBuild config file | file-pattern: `*/esbuild.config.*` | esbuild.config.js, esbuild.config.ts |
| 95 | Rollup config file | file-pattern: `*/rollup.config.*` | rollup.config.js, rollup.config.ts |
| 96 | Vitest config file | file-pattern: `*/vitest.config.*` | vitest.config.js, vitest.config.ts |
| 97 | Nuxt config file | file-pattern: `*/nuxt.config.*` | nuxt.config.js, nuxt.config.ts |
| 98 | Astro config file | file-pattern: `*/astro.config.*` | astro.config.js, astro.config.ts |
| 99 | SWC config file | file-pattern: `*/.swcrc` | .swcrc |
| 100 | Tauri config file | file-pattern: `*/tauri.conf.json` | tauri.conf.json |
| 101 | ANTLR files | file-pattern: `*.g`, `*.g4`, `*.interp` | MyGrammar.g, MyGrammar.g4, MyGrammar.interp |
| 102 | Webpack config file | file-pattern: `webpack.config.*` | webpack.config.ts, webpack.config.js |
| 103 | Legacy Tailwind config file | file-pattern: `*/tailwind.config.*` | tailwind.config.ts, tailwind.config.js |

> **Note:** While this project primarily provides language-specific watermarks, some targets use technology-specific watermarks instead. For example, an `eslint.config.ts` file will receive a watermark that associates it with ESLint rather than TypeScript. This helps distinguish its purpose from other files written in the same programming language.

#### Manifests

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 104 | package.json | file-pattern: `*/package.json` | package.json |
| 105 | tsconfig.json | file-pattern: `*/tsconfig.json` | tsconfig.json |
| 106 | pyproject.toml | file-pattern: `*/pyproject.toml` | pyproject.toml |
| 107 | go.mod | file-pattern: `*/go.mod` | go.mod |
| 108 | go.work | file-pattern: `*/go.work` | go.work |
| 109 | Gemfile | file-pattern: `*/Gemfile` | Gemfile |
| 110 | gemspec file | file-pattern: `*.gemspec` | my_gem.gemspec |

#### Repository Documentation & Governance Files

| # | Language / Target | Language ID / File Pattern | Example Filenames |
| --- | --- | --- | --- |
| 111 | CODEOWNERS file | file-pattern: `*/CODEOWNERS` | CODEOWNERS |
| 112 | CLAUDE.md | file-pattern: `*/CLAUDE.md` | CLAUDE.md |
| 113 | AGENTS.md | file-pattern: `*/AGENTS.md` | AGENTS.md |
| 114 | LICENSE | file-pattern: `*/LICENSE`, `*/LICENSE.txt`, `*/LICENSE.md` | LICENSE.md |

> ⭐ **Enjoying Language Watermarks?** If you find this project useful, consider giving the [repository](https://github.com/The-BigMan-tech/language-watermarks-vscode) a star. Your support is appreciated!

### 4. Customization

If you don't like the default icons or their size, you can edit them in the `watermarks.css` file:

- **Changing the opacity, size and positioning:** You can change those properties inside the `:root` block. Individual watermark rules can also define their own overrides on top of the `:root` defaults.
  
- **Replacing icons:** Find the target watermark rule and replace the value inside `url(...)` with a Base64-encoded image string. Make sure to update or remove the comment above the rule so that its attribution and licensing details accurately reflect the replacement icon.

> **Tip:** In `watermarks.css`, language IDs are matched using `data-mode-id`, while file patterns are matched using `data-uri`.

## Suggestions & Issues 💬

- **Request a watermark:** Leave a comment in the [watermark requests discussion](https://github.com/The-BigMan-tech/language-watermarks-vscode/discussions/1) after reading its format rules.

- **Rendering bugs:** If an icon renders incorrectly on a recent stable version of VS Code, open an [Issue](https://github.com/The-BigMan-tech/language-watermarks-vscode/issues) with your VS Code version and reproduction details. Issues on outdated VS Code versions or Insiders builds may be closed.

> **Note:** Pull requests are disabled so icon attribution and licensing details can be handled directly by the maintainer.

## Trimming the Stylesheet 📦

If you mind the size of the stylesheet that will be loaded into VS Code during startup, you may want a subset with only the watermarks you need. Follow this [walkthrough](https://github.com/The-BigMan-tech/language-watermarks-vscode/blob/master/watermarks-purger/README.md) to automatically trim it down.

## Icon Sources 🎨

The following platforms and websites provide the icons and graphic assets used in this project:

**General Icon Sources**

- [The Noun Project](https://thenounproject.com/)
- [SVG Repo](https://www.svgrepo.com/)
- [Simple Icons](https://simpleicons.org/)
- [Tech Icons](https://techicons.dev/)
- [theSVG](https://thesvg.org)

**Technology-Specific Sources**

- [C3 Programming Language](https://c3-lang.org/) — C3 language icon.
- [KCL](https://cncf-icons.com/icons/kcl/) — KCL icon (CNCF artwork).
- [TSRX](https://tsrx.dev/) — TSRX mark/icon.

*This project is independently maintained and is not officially affiliated with or endorsed by the respective owners of the referenced brands, logos, or icon sources. All trademarks and brand identities remain the property of their respective owners, and their inclusion does not grant any rights to use their respective trademarks*

## Third-Party Assets & Attribution ⚠️

This repository is released under the MIT License, but that license does not automatically extend to third-party icons and graphic assets included in `watermarks.css`. Each asset remains subject to its respective license and usage terms. Refer to the comments in `watermarks.css` for per-target icon sources, attribution details, license information, and modifications.

Assets whose licenses or redistribution permissions cannot be verified will be reviewed. If the necessary permissions cannot be obtained, those assets will be removed from the repository or replaced with suitably licensed alternatives. Until then, do not assume that those assets can be redistributed; verify the applicable terms or obtain permission from the rights holder before doing so.