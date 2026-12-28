// @ts-check
import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, realpathSync, writeFileSync } from "node:fs";
import { basename, dirname, join, resolve, sep } from "node:path";
import { isDeepStrictEqual, parseArgs } from "node:util";
import { pathToFileURL } from "node:url";
import {
  at,
  authoringSkill,
  buildPack,
  catalogue,
  documents,
  figurePath,
  json,
  list,
  parse,
  record,
  sha256,
  string,
  verifyPack,
} from "./pack.mjs";

/** @typedef {{version?:string|undefined, commit?:string|undefined, source?:string|undefined, local?:string|undefined, schema?:string|undefined}} Options */
const repo = "danruto/aqua-cutter-releases";
const api = `https://api.github.com/repos/${repo}/commits`;
const raw = `https://raw.githubusercontent.com/${repo}`;
const history = record(parse(readFileSync(new URL("./history.json", import.meta.url), "utf8")));
const stable = /^(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)\.(?:0|[1-9]\d*)$/;
const publicCommit = /^[0-9a-f]{40}$/;

/** @param {string} url */
async function download(url) {
  const response = await fetch(url, {
    redirect: "error",
    credentials: "omit",
    signal: AbortSignal.timeout(20000),
  });
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${url}`);
  return response.text();
}

/** @param {Options} options @param {typeof download} read */
async function pin({ version, commit }, read) {
  if (version) {
    let selected = commit ?? at(history, version, "commit");
    if (!selected) {
      const changes = list(
        parse(await read(`${api}?path=releases/${version}/manifest.json&per_page=100`)),
      );
      selected = at(changes.at(-1), "sha");
    }
    if (typeof selected !== "string" || !publicCommit.test(selected))
      throw new Error("No matching public release commit");
    return { version, commit: selected };
  }
  const head = string(at(parse(await read(`${api}/main`)), "sha"));
  if (!publicCommit.test(head)) throw new Error("Could not pin the public releases commit");
  const pointer = record(parse(await read(`${raw}/${head}/current.json`)));
  const selected = string(pointer["rendererVersion"]);
  if (
    Object.keys(pointer).length !== 3 ||
    pointer["manifestVersion"] !== 1 ||
    !stable.test(selected) ||
    pointer["manifest"] !== `releases/${selected}/manifest.json`
  )
    throw new Error("Invalid current pointer");
  return { version: selected, commit: head };
}

/** @param {string} bytes @param {string} version */
function manifestFrom(bytes, version) {
  const manifest = record(parse(bytes));
  const defaultSchemaVersion = string(manifest["defaultSchemaVersion"]);
  const schemas = record(manifest["schemas"]);
  const sourceCommit = string(manifest["sourceCommit"]);
  const assets = record(manifest["assets"]);
  const skill = manifest["authoringSkill"];
  if (
    Object.keys(manifest).length !== (skill === undefined ? 8 : 9) ||
    (skill !== undefined && !isDeepStrictEqual(skill, authoringSkill)) ||
    manifest["manifestVersion"] !== 1 ||
    manifest["rendererVersion"] !== version ||
    !stable.test(version) ||
    !/^(?:[0-9a-f]{40}|[0-9a-f]{64})$/.test(sourceCommit) ||
    manifest["authoringGuide"] !== "authoring.md" ||
    manifest["readme"] !== "README.md" ||
    !Object.hasOwn(schemas, defaultSchemaVersion) ||
    Object.keys(assets).length !== 2
  )
    throw new Error("Release manifest or pin mismatch");
  for (const [key, path] of Object.entries(schemas)) {
    if (!stable.test(key) || !/^schema\/[a-zA-Z0-9_.-]+\.json$/.test(string(path)))
      throw new Error("Invalid schema catalogue");
  }
  for (const ext of ["js", "css"]) {
    const asset = record(assets[ext]);
    if (
      Object.keys(asset).length !== 2 ||
      asset["path"] !== `renderer.${ext}` ||
      !/^sha384-[A-Za-z0-9+/]{64}$/.test(string(asset["integrity"]))
    )
      throw new Error("Invalid asset metadata");
  }
  return {
    rendererVersion: version,
    sourceCommit,
    defaultSchemaVersion,
    schemas,
    assets,
    authoringSkill: skill === undefined ? undefined : authoringSkill,
  };
}

/** @param {string} root @returns {(path:string)=>string} */
function localReader(root) {
  return (path) => {
    const file = join(root, path);
    if (!file.startsWith(root + sep) || realpathSync(file) !== file)
      throw new Error(`Not an ordinary release path: ${path}`);
    return readFileSync(file, "utf8");
  };
}

/** @param {string} checkout */
function preview(checkout) {
  const read = localReader(checkout);
  const data = record(parse(read("schema/versions.json")));
  /** @param {string} path */
  const asset = (path) => ({
    path,
    integrity: `sha384-${createHash("sha384")
      .update(read(`dist/${path}`))
      .digest("base64")}`,
  });
  const manifest = {
    rendererVersion: string(at(parse(read("package.json")), "version")),
    sourceCommit: null,
    authoringSkill: undefined,
    defaultSchemaVersion: string(data["defaultSchemaVersion"]),
    schemas: Object.fromEntries(
      Object.entries(record(data["schemas"])).map(([k, file]) => [k, `schema/${string(file)}`]),
    ),
    assets: { js: asset("renderer.js"), css: asset("renderer.css") },
  };
  return {
    manifest,
    kind: "preview",
    commit: null,
    documents: join(checkout, "docs/release"),
    schemaRoot: checkout,
    assetBase: join(checkout, "dist"),
    read,
    presentation: "stage",
  };
}

/** @param {Options} options @param {typeof download} request */
async function locate(options, request) {
  const { version, commit, local, source } = options;
  if (
    [version, local, source].filter((item) => item !== undefined).length > 1 ||
    (version !== undefined && !stable.test(version)) ||
    (commit !== undefined && (!version || !publicCommit.test(commit))) ||
    local === "" ||
    source === ""
  )
    throw new Error("Choose default, --version X.Y.Z [--commit SHA], --local DIR or --source DIR");
  if (source) return preview(realpathSync(source));
  const location = local
    ? { version: basename(realpathSync(local)), commit: null }
    : await pin(options, request);
  const root = local
    ? realpathSync(local)
    : `${raw}/${location.commit}/releases/${location.version}`;
  /** @type {(path:string)=>string|Promise<string>} */
  const read = local ? localReader(root) : (path) => request(`${root}/${path}`);
  const bytes = await read("manifest.json");
  const manifest = manifestFrom(bytes, location.version);
  const archived = history[location.version];
  if (archived && sha256(bytes) !== at(archived, "manifest"))
    throw new Error("Historical release manifest changed");
  const presentation = archived
    ? manifest.schemas["1.0.0"]
      ? "sections-only"
      : "stream"
    : undefined;
  return {
    manifest,
    kind: local ? "local" : "public",
    commit: location.commit,
    documents: root,
    schemaRoot: root,
    assetBase: local
      ? root
      : `https://cdn.jsdelivr.net/gh/${repo}@${location.commit}/releases/${location.version}`,
    read,
    presentation,
  };
}

/** @param {Awaited<ReturnType<typeof locate>>} location */
async function readCatalogue({ manifest, read }) {
  /** @type {Map<string,unknown>} */
  const roots = new Map();
  const paths = Object.values(manifest.schemas).map(string);
  if (Object.hasOwn(manifest.schemas, "2.2.0")) paths.push(figurePath);
  await Promise.all(paths.map(async (path) => roots.set(path, parse(await read(path)))));
  return catalogue(manifest.schemas, (path) => roots.get(path));
}

/** @param {Options} options */
export async function resolveSkill(options, request = download) {
  const location = await locate(options, request);
  const {
    manifest,
    presentation,
    read,
    kind,
    commit,
    documents: root,
    schemaRoot,
    assetBase,
  } = location;
  const { rendererVersion, defaultSchemaVersion, assets } = manifest;
  const schemaVersion = options.schema ?? defaultSchemaVersion;
  if (!Object.hasOwn(manifest.schemas, schemaVersion))
    throw new Error(`Renderer ${rendererVersion} does not declare this schema`);
  const schemas = await readCatalogue(location);
  const links = manifest.authoringSkill ?? authoringSkill;
  const guideDirectory = dirname(links.guide);
  /** @param {string} name @returns {Promise<[string, string]>} */
  const load = async (name) => {
    const path = name === "capabilities.json" ? links.capabilities : `${guideDirectory}/${name}`;
    return [name, await read(path)];
  };
  const files = presentation
    ? buildPack(manifest, schemas, presentation)
    : Object.fromEntries(await Promise.all([...documents, "capabilities.json"].map(load)));
  verifyPack(manifest, schemas, files);
  const selection = {
    kind,
    rendererVersion,
    commit,
    schemaVersion,
    locked: options.schema !== undefined,
    documents: root,
    schemaRoot,
    assetBase,
    assets,
    catalogueHash: sha256(string(files["capabilities.json"])),
  };
  return { selection, files };
}

async function main() {
  const { values } = parseArgs({
    options: {
      out: { type: "string" },
      version: { type: "string" },
      commit: { type: "string" },
      local: { type: "string" },
      source: { type: "string" },
      schema: { type: "string" },
    },
  });
  if (!values.out) throw new Error("Expected --out NEW_DIRECTORY");
  const target = resolve(values.out);
  const out = join(realpathSync(dirname(target)), basename(target));
  if (values.local && out.startsWith(realpathSync(values.local) + sep))
    throw new Error("Choose an output outside the release");
  const { selection, files } = await resolveSkill(values);
  mkdirSync(out, { mode: 0o700 });
  mkdirSync(join(out, "skills"));
  for (const [file, text] of Object.entries(files))
    writeFileSync(join(out, "skills", file), text, { flag: "wx" });
  writeFileSync(join(out, "selection.json"), json(selection), { flag: "wx" });
  console.log(
    `${selection.kind} ${selection.rendererVersion} · schema ${selection.schemaVersion} · ${selection.commit ?? selection.documents}`,
  );
  console.log(join(out, "skills/SKILL.md"));
}

if (process.argv[1] && import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href)
  main().catch((error) => {
    console.error(error instanceof Error ? error.message : "Resolution failed");
    process.exitCode = 1;
  });
