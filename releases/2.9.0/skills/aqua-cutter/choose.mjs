// @ts-check
import { readFileSync, realpathSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { at, choices, json, list, parse, record, sha256, string } from "./pack.mjs";

/** @param {string} directory */
export function savedSelection(directory) {
  const file = join(directory, "selection.json");
  const data = record(parse(readFileSync(file, "utf8")));
  const text = readFileSync(join(directory, "skills/capabilities.json"), "utf8");
  const pack = parse(text);
  const rendererVersion = string(data["rendererVersion"]);
  const schemaVersion = string(data["schemaVersion"]);
  const locked = data["locked"];
  if (
    sha256(text) !== data["catalogueHash"] ||
    at(pack, "rendererVersion") !== rendererVersion ||
    typeof locked !== "boolean" ||
    !at(pack, "schemas", schemaVersion)
  )
    throw new Error("Selection and pack do not match");
  const selection = {
    ...data,
    rendererVersion,
    schemaVersion,
    locked,
    kind: string(data["kind"]),
    assetBase: string(data["assetBase"]),
    commit: data["commit"],
    assets: record(data["assets"]),
  };
  return { file, selection, pack };
}

/** @param {unknown} pack @param {{locked:boolean, schemaVersion:string}} selection @param {string[]} needs */
export function choose(pack, selection, needs) {
  const schemas = record(at(pack, "schemas"));
  const versions = selection.locked
    ? [selection.schemaVersion]
    : Object.keys(schemas).sort((a, b) => a.localeCompare(b, "en", { numeric: true }));
  for (const version of versions) {
    const data = record(schemas[version]);
    const profile = {
      version,
      schema: string(data["schema"]),
      example: string(data["example"]),
      required: list(data["required"]).map(string),
      sections: list(data["sections"]).map(string),
      visuals: list(data["visuals"]).map(string),
      layouts: list(data["layouts"]).map(string),
      features: list(data["features"]).map(string),
    };
    const available = choices(profile);
    if (needs.every((name) => available.includes(name))) return profile;
  }
  throw new Error(
    `No compatible schema in ${versions.join(", ")} for ${needs.join(", ")}. Keep the pin and reconsider the presentation.`,
  );
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href) {
  try {
    const [directory, ...needs] = process.argv.slice(2);
    if (!directory || !needs.length) throw new Error("Expected SELECTION_DIRECTORY COMPONENT ...");
    const { file, selection, pack } = savedSelection(directory);
    const profile = choose(pack, selection, needs);
    if (selection.schemaVersion !== profile.version)
      writeFileSync(file, json({ ...selection, schemaVersion: profile.version }));
    console.log(json(profile));
  } catch (error) {
    console.error(error instanceof Error ? error.message : "Selection failed");
    process.exitCode = 1;
  }
}
