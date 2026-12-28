// @ts-check
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { isDeepStrictEqual } from "node:util";

/** @typedef {{schema: string, example: string, required: string[], sections: string[], visuals: string[], layouts: string[], features: string[]}} Profile */
/** @typedef {Record<string, Profile>} Profiles */
/** @typedef {Record<string, string>} Strings */
/** @typedef {{rendererVersion:string, sourceCommit:string|null, defaultSchemaVersion:string}} Identity */

/** @param {string | Buffer} bytes */
export const sha256 = (bytes) => createHash("sha256").update(bytes).digest("hex");
/** @param {unknown} value */
export const json = (value) => `${JSON.stringify(value, null, 2)}\n`;
/** @param {string | undefined} text @returns {unknown} */
export function parse(text) {
  if (!text) throw new Error("Missing JSON document");
  try {
    return JSON.parse(text);
  } catch {
    throw new Error("Invalid JSON. Check the selected document.");
  }
}

/** @param {unknown} value @returns {value is Record<string, unknown>} */
function isRecord(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

/** @param {unknown} value */
export function record(value) {
  if (!isRecord(value)) throw new Error("Expected an object");
  return value;
}

/** @param {unknown} value */
export function string(value) {
  if (typeof value !== "string" || !value) throw new Error("Expected a nonempty string");
  return value;
}

/** @param {unknown} value @returns {unknown[]} */
export function list(value) {
  if (!Array.isArray(value)) throw new Error("Expected an array");
  return value;
}

/** @param {unknown} value @param {...string} keys @returns {unknown} */
export function at(value, ...keys) {
  for (const key of keys) {
    if (value === undefined) return undefined;
    value = record(value)[key];
  }
  return value;
}

export const references = [
  "storytelling",
  "component-selection",
  "composition",
  "architecture",
  "animation",
  "validation",
];
export const documents = ["SKILL.md", ...references.map((name) => `${name}.md`)];
export const authoringSkill = Object.freeze({
  entryPoint: "skills/aqua-cutter/SKILL.md",
  guide: "skills/SKILL.md",
  capabilities: "skills/capabilities.json",
});

export const figurePath = "schema/story-figure.2.2.0.schema.json";

/** @param {unknown} schemas @param {(path: string) => unknown} read @returns {Profiles} */
export function catalogue(schemas, read) {
  return Object.fromEntries(
    Object.entries(record(schemas)).map(([version, path]) => {
      const schema = string(path);
      const root = read(schema);
      const defs = record(at(root, "$defs"));
      if (at(root, "properties", "schemaVersion", "const") !== version)
        throw new Error(`Schema root mismatch: ${version}`);
      /** @param {unknown} member */
      function discriminator(member) {
        const [file, key] = string(at(member, "$ref")).split("#/$defs/");
        const source =
          file === "" ? root : `schema/${file}` === figurePath ? read(figurePath) : undefined;
        return string(at(source, "$defs", string(key), "properties", "type", "const"));
      }
      const features = [];
      if (defs["tourHighlight"]) features.push("tour-highlight");
      if (defs["graphDiagramKind"]) features.push("graph-kinds");
      if (defs["c4AlternateViews"]) features.push("alternateViews");
      if (defs["atlasTopic"]) features.push("atlas");
      if (at(defs, "storyStop", "properties", "motion")) features.push("motion");
      if (at(defs, "composedChapter", "properties", "decision")) features.push("chapter-decisions");
      return [
        version,
        {
          schema,
          example: `examples/v${version}.json`,
          required: list(at(root, "required")).map(string),
          sections: list(at(root, "properties", "sections", "items", "oneOf")).map(discriminator),
          visuals: list(at(defs, "storyVisual", "oneOf") ?? []).map(discriminator),
          layouts: list(at(defs, "animatedOverview", "properties", "layout", "enum") ?? []).map(
            string,
          ),
          features,
        },
      ];
    }),
  );
}

/** @param {Profile} profile */
export function choices(profile) {
  return [...profile.sections, ...profile.visuals, ...profile.layouts, ...profile.features];
}

/** @param {string} name @param {Set<string>} enabled */
function reference(name, enabled) {
  const text = readFileSync(new URL(`./references/${name}.md`, import.meta.url), "utf8");
  let include = true;
  return (
    text
      .split("\n")
      .filter((line) => {
        const gate = /^<!-- requires ([\w-]+) -->$/.exec(line);
        if (!gate) return include;
        include = enabled.has(string(gate[1]));
        return false;
      })
      .join("\n")
      .trimEnd() + "\n"
  );
}

/** @param {string} version @param {string} presentation @param {Profiles} schemas */
function guide(version, presentation, schemas) {
  const rows = Object.entries(schemas).map(
    ([key, p]) =>
      `| ${key} | ${p.visuals.join(", ") || "Sections only"} | ${p.layouts.join(", ") || "None"} | ${p.features.join(", ") || "—"} | ${p.example} |`,
  );
  return `---
name: aqua-cutter-presentation
description: Present an already chosen walkthrough using the ${presentation} reader for ${version}.
---

# Present with ${version} · ${presentation}

Preserve the supplied story, evidence, qualifications and order. Return missing facts to the caller. Do not gather evidence or decide what happened.

Read [storytelling](storytelling.md), then [choose a component](component-selection.md) for each beat. Use [composition](composition.md) for structure, [architecture](architecture.md) for maps and [animation](animation.md) for movement. Finish with [validation](validation.md).

Use only the selected row, not the union. The exact section list, root fields and schema paths are in \`capabilities.json\`. A non-empty opening column means an animated overview is **required**. Paths to complete examples and \`authoring.md\` start at the release document root, not this folder. Examples illustrate shape, never evidence.

| Schema | Stop visuals | Opening layouts | Options | Complete example |
| --- | --- | --- | --- | --- |
${rows.join("\n")}
`;
}

/** @param {Identity} manifest @param {Profiles} schemas @param {string} presentation @param {Strings} installer @returns {Strings} */
export function buildPack(manifest, schemas, presentation, installer = {}) {
  const enabled = new Set([
    presentation,
    ...Object.values(schemas).flatMap((p) => [...choices(p), ...p.required]),
  ]);
  const identity =
    manifest.sourceCommit === null
      ? `unpublished preview (${manifest.rendererVersion})`
      : manifest.rendererVersion;
  /** @type {Strings} */
  const files = { "SKILL.md": guide(identity, presentation, schemas) };
  for (const name of references) files[`${name}.md`] = reference(name, enabled);
  const hashes = Object.fromEntries(
    Object.entries(files).map(([name, text]) => [name, sha256(text)]),
  );
  return {
    ...files,
    "capabilities.json": json({
      format: 1,
      rendererVersion: manifest.rendererVersion,
      sourceCommit: manifest.sourceCommit,
      defaultSchemaVersion: manifest.defaultSchemaVersion,
      presentation,
      schemas,
      hashes,
      installer,
    }),
  };
}

/** @param {Identity} manifest @param {Profiles} schemas @param {Strings} files */
export function verifyPack(manifest, schemas, files) {
  const pack = record(parse(files["capabilities.json"]));
  if (
    pack["format"] !== 1 ||
    !["sections-only", "stream", "stage"].includes(string(pack["presentation"])) ||
    pack["rendererVersion"] !== manifest.rendererVersion ||
    pack["sourceCommit"] !== manifest.sourceCommit ||
    pack["defaultSchemaVersion"] !== manifest.defaultSchemaVersion ||
    !isDeepStrictEqual(pack["schemas"], schemas)
  )
    throw new Error("Skill catalogue does not match this release");
  for (const name of documents) {
    if (!files[name]?.trim() || sha256(files[name]) !== at(pack, "hashes", name))
      throw new Error(`Skill reference mismatch: ${name}`);
  }
  return pack;
}
