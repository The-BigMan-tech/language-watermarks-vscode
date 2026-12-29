import type { Watermarks } from "./src/type.ts";

// Only change these if you moved watermarks.css or want a different output location

export const inputPath = "./watermarks.css";
export const outputPath = "./output/watermarks.css";

export const keep: Watermarks = {
    LanguageIDs: [
        "python"
    ],
    FilePatterns: [
        "/pyproject.toml"
    ]
} 