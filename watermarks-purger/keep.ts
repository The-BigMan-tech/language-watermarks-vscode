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
