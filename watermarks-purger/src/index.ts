import { inputPath, keep, outputPath } from "../keep.ts";

import fs from "node:fs";
import path from "node:path";

import prettier from "prettier";
import ansis from "ansis";

import {
    parse,
    walk,
    generate,
    type CssNode,
    type AttributeSelector,
    type List,
    type ListItem,
    type Rule,
} from "css-tree";

interface TextSpan {
    start: number;
    end: number;
    text: string;
}

const allowedModes = new Set(
    (keep.LanguageIDs ?? []).map((id) => id.trim().toLowerCase()),
);

const allowedPatterns: RegExp[] = (keep.FilePatterns ?? []).map(
    compileFilePattern,
);

function escapeRegex(str: string): string {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function compileFilePattern(pattern: string | RegExp): RegExp {
    if (pattern instanceof RegExp) {
        return pattern.flags.includes("i")
            ? pattern
            : new RegExp(pattern.source, `${pattern.flags}i`);
    }

    const trimmed = pattern.trim();
    const hasWildcard = trimmed.includes("*");

    // Convert `*` globs into `.*` while escaping all other regex metacharacters
    const globbed = trimmed
        .split("*")
        .map((segment) => escapeRegex(segment))
        .join(".*");

    let source: string;
    if (hasWildcard) {
        source = globbed.startsWith("/") || globbed.startsWith(".")
            ? globbed
            : `/${globbed}`;
    } else if (trimmed.endsWith("/") || trimmed.endsWith(".")) {
        // Prefix patterns like "/.github/" or "/vite.config."
        source = `${globbed}.*`;
    } else if (trimmed.startsWith("/")) {
        source = `${globbed}$`;
    } else {
        // Extension/suffix patterns like ".svg" or ".solid.tsx"
        source = `${globbed}$`;
    }

    return new RegExp(source, "i");
}

function normalizeUriValue(rawValue: string): string {
    try {
        return decodeURIComponent(rawValue).replace(/\\/g, "/");
    } catch {
        return rawValue.replace(/\\/g, "/");
    }
}

function readAttrValue(valueNode: AttributeSelector["value"]): string {
    if (!valueNode) return "";
    if (valueNode.type === "String") return valueNode.value;
    if (valueNode.type === "Identifier") return valueNode.name;
    const maybeValue = (valueNode as { value?: unknown }).value;
    return typeof maybeValue === "string" ? maybeValue : "";
}

function readAttrName(nameNode: AttributeSelector["name"]): string {
    if (typeof nameNode === "string") return nameNode;
    if (nameNode && typeof nameNode === "object" && "name" in nameNode) {
        return String((nameNode as { name: unknown }).name);
    }
    return "";
}

function collectAttributeSelectors(selectorNode: CssNode): AttributeSelector[] {
    const attrs: AttributeSelector[] = [];
    walk(selectorNode, {
        enter(node: CssNode) {
            if (node.type === "AttributeSelector") {
                attrs.push(node);
            }
        },
    });
    return attrs;
}

function matchesFilePattern(rawValue: string): boolean {
    const candidates = new Set([rawValue, normalizeUriValue(rawValue)]);
    for (const candidate of candidates) {
        if (allowedPatterns.some((re) => re.test(candidate))) {
            return true;
        }
    }
    return false;
}

function selectorMatches(selectorNode: CssNode): boolean {
    const attrs = collectAttributeSelectors(selectorNode);

    let hasModeAttr = false;
    let hasUriAttr = false;
    let modeOk = false;
    let uriOk = false;

    for (const attr of attrs) {
        const name = readAttrName(attr.name).toLowerCase();
        const rawValue = readAttrValue(attr.value);

        if (name === "data-mode-id") {
            hasModeAttr = true;
            if (allowedModes.has(rawValue.trim().toLowerCase())) {
                modeOk = true;
            }
        }

        if (name === "data-uri") {
            hasUriAttr = true;
            if (!rawValue) continue;

            const matcher = attr.matcher ?? "";
            const caseInsensitive = (attr.flags ?? "").toLowerCase().includes("i");

            if (matcher === "$=") {
                const normalized = normalizeUriValue(rawValue);
                const target = caseInsensitive ? normalized.toLowerCase() : normalized;
                const matched = allowedPatterns.some((re) => {
                    const reFlags = re.flags.includes("i") || caseInsensitive ? "i" : "";
                    const checkRe = new RegExp(re.source, reFlags);
                    return checkRe.test(target) || checkRe.test(rawValue);
                });
                if (matched) uriOk = true;
            } else if (matchesFilePattern(rawValue)) {
                uriOk = true;
            }
        }
    }

    if (!hasModeAttr && !hasUriAttr) return true;
    if (hasModeAttr && modeOk) return true;
    if (hasUriAttr && uriOk) return true;
    return false;
}

function extractComments(cssText: string): TextSpan[] {
    const spans: TextSpan[] = [];
    const commentRegex = /\/\*[\s\S]*?\*\//g;
    let match: RegExpExecArray | null;

    while ((match = commentRegex.exec(cssText)) !== null) {
        spans.push({
            start: match.index,
            end: match.index + match[0].length,
            text: match[0],
        });
    }

    return spans;
}

function getRuleOffsets(rule: Rule): { start: number; end: number } | null {
    const loc = rule.loc;
    if (!loc?.start || !loc?.end) return null;
    if (typeof loc.start.offset !== "number" || typeof loc.end.offset !== "number") {
        return null;
    }
    return { start: loc.start.offset, end: loc.end.offset };
}

function emitNodeWithComments(
    node: CssNode,
    ruleComments: WeakMap<Rule, string[]>,
): string {
    if (node.type === "StyleSheet") {
        const parts: string[] = [];
        (node.children as List<CssNode>).forEach((child) => {
            parts.push(emitNodeWithComments(child, ruleComments));
        });
        return parts.join("\n");
    }

    if (node.type === "Atrule") {
        const prelude = node.prelude ? ` ${generate(node.prelude)}` : "";
        if (!node.block) {
            return `@${node.name}${prelude};`;
        }
        const inner = emitNodeWithComments(node.block, ruleComments);
        return `@${node.name}${prelude} {\n${inner}\n}`;
    }

    if (node.type === "Block") {
        const parts: string[] = [];
        (node.children as List<CssNode>).forEach((child) => {
            parts.push(emitNodeWithComments(child, ruleComments));
        });
        return parts.join("\n");
    }

    if (node.type === "Rule") {
        const attached = ruleComments.get(node) ?? [];
        const prefix = attached.length > 0 ? `${attached.join("\n")}\n` : "";
        return `${prefix}${generate(node)}`;
    }

    return generate(node);
}

async function main() {
    const css = fs.readFileSync(inputPath, "utf8");
    const comments = extractComments(css);
    const ast = parse(css, { parseValue: false, positions: true });

    const allRules: Array<{ rule: Rule; start: number; end: number }> = [];
    const keptRules = new Set<Rule>();

    walk(ast, {
        enter(
            node: CssNode,
            item: ListItem<CssNode> | null,
            list: List<CssNode> | null,
        ) {
            if (node.type !== "Rule") return;

            const offsets = getRuleOffsets(node);
            if (offsets) {
                allRules.push({ rule: node, ...offsets });
            }

            if (
                !node.prelude ||
                node.prelude.type !== "SelectorList" ||
                !item ||
                !list
            ) {
                return;
            }

            const selectors = node.prelude.children as List<CssNode>;
            const toRemove: Array<ListItem<CssNode>> = [];

            selectors.forEach((selectorNode, selectorItem) => {
                if (!selectorMatches(selectorNode) && selectorItem) {
                    toRemove.push(selectorItem);
                }
            });

            for (const selectorItem of toRemove) {
                selectors.remove(selectorItem);
            }

            if (selectors.isEmpty) {
                list.remove(item);
            } else {
                keptRules.add(node);
            }
        },
    });

    allRules.sort((a, b) => a.start - b.start);

    const ruleComments = new WeakMap<Rule, string[]>();
    const usedCommentIndices = new Set<number>();

    for (let i = 0; i < allRules.length; i++) {
        const current = allRules[i];
        if (!keptRules.has(current.rule)) continue;

        const prevEnd = i === 0 ? 0 : allRules[i - 1].end;
        const attached: string[] = [];

        comments.forEach((comment, idx) => {
            if (usedCommentIndices.has(idx)) return;
            if (comment.start >= prevEnd && comment.end <= current.start) {
                attached.push(comment.text);
                usedCommentIndices.add(idx);
            }
        });

        if (attached.length > 0) {
            ruleComments.set(current.rule, attached);
        }
    }

    const assembled = emitNodeWithComments(ast, ruleComments);
    const formatted = await prettier.format(assembled, {
        parser: "css",
        tabWidth: 4,
    });

    fs.mkdirSync(path.dirname(outputPath), { recursive: true });
    fs.writeFileSync(outputPath, formatted);

    console.log(ansis.green('\nSuccessfully emitted the purged watermarks'));
}

main();
