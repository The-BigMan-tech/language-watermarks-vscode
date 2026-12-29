# How to Purge `watermarks.css`

By default, `watermarks.css` ships with every supported language and file target, which makes the stylesheet large (~4 MB). If you only work in a handful of languages, you can use **PurgeCSS** to strip out everything you don't need and shrink it down to just a few kilobytes.

This guide walks you through this process:

## Prerequisites

### 1. Install Node.js

To use PurgeCSS, you will need Node.js. If you don't already have it, download and install the **LTS** version of Node.js from [nodejs.org](https://nodejs.org/).

Verify that both Node.js and `npm` are available by running:

```bash
node -v
npm -v
```

### 2. Install PurgeCSS Globally

Install the PurgeCSS CLI so that you can run it from any folder:

```bash
npm install -g purgecss
```

Verify the installation:

```bash
purgecss --version
```

## Setup

### 3. Get the Required Files

Download these two files from the latest [GitHub Release](https://github.com/The-BigMan-tech/language-watermarks-vscode/releases):

1. `watermarks.css` — the full watermark stylesheet.
2. `purge-intellisense.json` — the VS Code HTML Custom Data file that gives you autocomplete for the supported language targets.

### 4. Create Your Workspace Folder

Create a new folder named `purged-watermarks` anywhere on your computer and open it in VS Code. Place both files directly inside the `purged-watermarks` root folder:

```text
purged-watermarks/
├── watermarks.css
└── purge-intellisense.json
```

### 5. Link the IntelliSense File in Workspace Settings

1. In VS Code, create a `.vscode` folder inside `purged-watermarks` if it doesn't exist yet.
2. Create (or open) `.vscode/settings.json`.
3. Add the `html.customData` entry pointing to `purge-intellisense.json` and save the file:

```json
{
  "html.customData": [
    "./purge-intellisense.json"
  ]
}
```

> Because workspace relative paths resolve from the workspace root (`purged-watermarks/`), `./purge-intellisense.json` points directly to the file you placed there in Step 4.

## Creating Your Keep List

### 6. Create `keep.html`

In the root of `purged-watermarks`, create a file named `keep.html`. It determines which watermarks stay. Copy the following snippet into it:

```html
<!-- htmlhint-disable-next-line doctype-first -->
<div class="monaco-editor monaco-diff-editor">
    
</div>
```

> **Why no `<html>` or `<body>` tags?** PurgeCSS matches raw tags and tokens in the content file. Leaving out the full HTML document wrapper prevents it from accidentally preserving the `html` watermark.
>
> The top comment disables `doctype-first` warnings from the HTMLHint extension, if you have it installed.

### 7. Pick Your Languages / File Patterns

To preserve a target by its language ID, add an empty `div` with a `data-mode-id` attribute inside the parent `div`. For targets matched by a file pattern in the [watermarks table](https://github.com/The-BigMan-tech/language-watermarks-vscode#4-supported-languages--files), use a `data-uri` attribute instead.

Place your cursor inside the quotes of `data-mode-id=""` (or `data-uri=""`) and press **`Ctrl+Space`** (or **`Cmd+Space`** on macOS). VS Code will suggest the supported values from `purge-intellisense.json` so you can pick the ones you want to keep.

For example, copy the following snippet to preserve the watermarks for Python and `pyproject.toml`:

```html
<!-- htmlhint-disable-next-line doctype-first -->
<div class="monaco-editor monaco-diff-editor">
    <div data-mode-id="python"></div>
    <div data-uri="/pyproject.toml"></div>
</div>
```

> **Note:** Delete unused lines instead of commenting them out. This is because HTML comments do not hide entries from PurgeCSS; its default extractor still reads commented-out tokens.

## Purging the Stylesheet

### 8. Run PurgeCSS

Open the terminal inside `purged-watermarks` and run:

```bash
purgecss --css watermarks.css --content keep.html --output ./output
```

This scans `keep.html`, keeps only the matching selectors from `watermarks.css`, and writes the trimmed stylesheet to `./output/watermarks.css` without overwriting your original copy.

### 9. Use the Purged File

Add the newly generated `./output/watermarks.css` file to your VS Code CSS loader extension settings using a `file:///` path:

```json
"vscode_custom_css.imports": [
  "file:///path/to/purged-watermarks/output/watermarks.css"
]
```