// @ts-check
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { savedSelection } from "./choose.mjs";
import { at, parse } from "./pack.mjs";

/** @param {ReturnType<typeof savedSelection>['selection']} selection @param {string} ext */
async function asset(selection, ext) {
  const { assets, assetBase, kind, commit, rendererVersion } = selection;
  const name = `renderer.${ext}`;
  let bytes;
  if (kind === "public") {
    if (
      typeof commit !== "string" ||
      !/^[0-9a-f]{40}$/.test(commit) ||
      !/^\d+\.\d+\.\d+$/.test(rendererVersion) ||
      assetBase !==
        `https://cdn.jsdelivr.net/gh/danruto/aqua-cutter-releases@${commit}/releases/${rendererVersion}`
    )
      throw new Error("Invalid public release location");
    const response = await fetch(`${assetBase}/${name}`, {
      credentials: "omit",
      redirect: "error",
      signal: AbortSignal.timeout(30000),
    });
    if (!response.ok) throw new Error(`HTTP ${response.status} for ${name}`);
    bytes = Buffer.from(await response.arrayBuffer());
  } else {
    if (kind !== "preview" && kind !== "local") throw new Error("Unknown release kind");
    bytes = readFileSync(join(assetBase, name));
  }
  const integrity = `sha384-${createHash("sha384").update(bytes).digest("base64")}`;
  if (at(assets, ext, "path") !== name || integrity !== at(assets, ext, "integrity"))
    throw new Error(`Integrity failure: ${name}`);
  return bytes;
}

/** @param {unknown} driver @returns {driver is typeof import('playwright')} */
function isDriver(driver) {
  return typeof at(driver, "chromium", "launch") === "function";
}

async function check() {
  const [directory, path, ...extra] = process.argv.slice(2);
  if (!directory || !path || extra.length)
    throw new Error("Expected SELECTION_DIRECTORY WALKTHROUGH.json");
  const { selection } = savedSelection(directory);
  const json = readFileSync(path, "utf8");
  if (at(parse(json), "schemaVersion") !== selection.schemaVersion)
    throw new Error("Payload does not match selected schema");
  /** @type {unknown} */
  const driver = createRequire(join(process.cwd(), "package.json"))("playwright");
  if (!isDriver(driver)) throw new Error("Playwright Chromium is unavailable");
  const [js, css] = await Promise.all([asset(selection, "js"), asset(selection, "css")]);
  const browser = await driver.chromium.launch();
  try {
    const page = await browser.newPage({ serviceWorkers: "block" });
    await page.route("**/*", (route) => route.abort());
    await page.context().setOffline(true);
    await page.setContent("<main></main>");
    await page.addStyleTag({ content: css.toString("utf8") });
    await page.addScriptTag({ content: js.toString("utf8") });
    const result = await page.evaluate(
      async ({ json, version }) => {
        const api = window.AquaCutterRender;
        if (api?.rendererVersion !== version) return "Renderer version mismatch";
        const validated = api.validateWalkthrough(json);
        if (!validated.ok) return `Validation failed: ${JSON.stringify(validated.issues)}`;
        const root = document.querySelector("main");
        if (!root) return "No mount container";
        const mounted = await api.mountWalkthrough(root, json);
        if (!mounted.ok) return `Mount failed: ${JSON.stringify(mounted.issues)}`;
        mounted.handle.unmount();
        return null;
      },
      { json, version: selection.rendererVersion },
    );
    if (result) throw new Error(result);
    console.log(
      `Validated and mounted: ${selection.kind} ${selection.rendererVersion}, schema ${selection.schemaVersion}`,
    );
  } finally {
    await browser.close();
  }
}

check().catch((error) => {
  console.error(error instanceof Error ? error.message : "Browser check failed");
  process.exitCode = 1;
});
