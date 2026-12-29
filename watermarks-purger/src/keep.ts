import { WatermarksToKeep } from "./type.ts";

export const inputPath = "../watermarks.css";
export const outputPath = "./output/watermarks.css";

export const keep: WatermarksToKeep = {
    LanguageIDs: [
        "cmake"
    ],
    FilePatterns: [
        "/pyproject.toml",
        "/package.json"
    ],
} 