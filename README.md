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

| Language / Target | Selector / Trigger | Example Filenames |
| :--- | :--- | :--- |
| _Add entries here_ | `data-mode-id` or `data-uri$` | _e.g., `main.rs`, `Dockerfile`_ |


## Suggestions & Issues 💬

Pull requests are disabled to keep `watermarks.css` diffs clean and centrally reviewed.

- **Request a watermark:** Leave a comment in the [watermark requests discussion](https://github.com/The-BigMan-tech/language-watermarks-vscode/discussions/1) after reading its format rules.
  
- **Rendering bugs:** If an icon renders incorrectly on a recent stable version of VS Code, open an [Issue](https://github.com/The-BigMan-tech/language-watermarks-vscode/issues) with your VS Code version and reproduction details. Issues on outdated VS Code versions or Insiders builds may be closed.


## Credits & Disclaimer ⚖️

Releasing this repository under the MIT License does not mean every embedded icon is MIT-licensed. Check the comments in `watermarks.css` for per-icon attribution details, as licenses for some icons could not be verified.
