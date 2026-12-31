# How to Purge `watermarks.css`

By default, `watermarks.css` ships with embedded images of every supported language and file target, which makes the stylesheet large. If you only work in a handful of languages, you can strip out everything you don't need and shrink it down to just a few kilobytes.

This guide walks you through that process:

### 1. Install Node.js

If you don't have it already, download and install the **LTS** version of Node.js from [nodejs.org](https://nodejs.org/).

Verify that both Node.js and `npm` are available by running:

```bash
node -v
npm -v
```

### 2. Get the Required Files

Download these two files from the latest [GitHub Release](https://github.com/The-BigMan-tech/language-watermarks-vscode/releases):

1. `watermarks.css` — the full watermark stylesheet.
2. `watermarks-purger.zip` — a self-contained TypeScript utility in `language-watermarks-vscode` that helps prune the stylesheet.

Extract `watermarks-purger.zip` into a `watermarks-purger` folder, place `watermarks.css` inside that folder, and open it in VS Code.

### 3. Install the Dependencies

Run this command in the terminal inside the `watermarks-purger` folder to install the dependencies:

```bash
npm install
```

### 4. Pick Your Languages / File Patterns

Open `keep.ts` inside `watermarks-purger`.

To preserve a target by its language ID, add that entry as a string inside the `LanguageIDs` array in `keep`. For targets matched by a file pattern in the [watermarks table](https://github.com/The-BigMan-tech/language-watermarks-vscode#4-supported-languages--files), insert the entry in the `FilePatterns` array instead. You should have IntelliSense for the suggested targets.

For example, to preserve the watermarks of Python and `pyproject.toml`, your `keep.ts` file will look like this:

```typescript
import type { Watermarks } from "./src/type.ts";

export const keep: Watermarks = {
    LanguageIDs: [
        "python"
    ],
    FilePatterns: [
        "/pyproject.toml"
    ]
} 

/*
    Only change these variables if you have a different path for your watermarks.css file 
    or you want a different output location
*/
export const inputPath = "./watermarks.css";
export const outputPath = "./output/watermarks.css";

```

> Note: The IntelliSense definitions in `watermarks-purger.zip` are matched to the `watermarks.css` file from the same release version. Make sure you use the corresponding files together to avoid mismatches.

### 5. Run the Purge Command

Open the terminal inside `watermarks-purger` and run:

```bash
npm run purge
```

This uses your `keep` configuration to output a trimmed version of the stylesheet to `./output/watermarks.css` without overwriting your original copy.

### 6. Use the Purged File

Add the newly generated `./output/watermarks.css` file to your VS Code CSS loader extension settings using a `file:///` path:

```json
"vscode_custom_css.imports": [
  "file:///path/to/watermarks-purger/output/watermarks.css"
]
```

> **Note:** In my test run against release `v2026.12.28.2`, the example configuration reduced the output size from approximately 4 MB to 126 KB (about 97% smaller). Your actual savings will vary depending on the stylesheet version and your `keep` list.

> If you encounter any issues with the purger, please open an [Issue](https://github.com/The-BigMan-tech/language-watermarks-vscode/issues) 