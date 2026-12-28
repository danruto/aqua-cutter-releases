# Renderer release

Use the assets, schemas, [authoring guide](authoring.md) and [complete default example](examples/v2.0.0.json) from this same immutable release. The manifest supplies the exact renderer version, source commit, default schema, supported roots and SHA-384 integrity values. Renderer versions and payload schema versions are independent.

## Authoring skill

For this release, start at `skills/SKILL.md`. Its companion `skills/capabilities.json` lists the sections, visuals, layouts and required fields for each exact schema. For a reusable, version-selecting installation, copy the **whole** `skills/aqua-cutter/` directory from a trusted release into your agent's skills directory. Only install that entry, not a separate skill for each renderer. It needs Node 22 or 24. Its optional browser check uses an existing Playwright installation.

Tools can read `authoringSkill.entryPoint`, `authoringSkill.guide` and `authoringSkill.capabilities` in `manifest.json`. Resolve them relative to the manifest at the same pinned commit. The capability catalogue's `installer` map lists the files and SHA-256 hashes relative to the entry point's directory. Discovery never installs or runs the skill. Older manifests may omit `authoringSkill`.

The caller supplies the story and evidence. The skill advises how to present it. Keep the renderer and schema selection outside the payload; never upgrade a pin to get a different visual.

## Release capabilities

The renderer in this repository accepts exact walkthrough schemas **2.0.0** (the catalogue default), **2.1.0**, **2.2.0**, **2.3.0**, **2.4.0**, **2.5.0**, **2.6.0**, **2.7.0**, **2.8.0**, **2.9.0** and **2.10.0**. Schema **2.0.0** is the default, and every later schema (**2.1.0** through **2.10.0**) requires explicit opt-in. Every payload must name its exact schema version.

The [authoring matrix](authoring.md#version-selection) links the schemas and complete synthetic examples. The guide links complete synthetic inputs for every [story figure family](authoring.md#story-figures) and the [explainer sections](authoring.md#explainer-sections).

- **2.1.0** supports all 33 Pele diagram types and native C4 levels.
- **2.2.0** supports story figures, the guided tour and the explainer sections.
- **2.3.0** supports [guided chapter highlights](authoring.md#guided-chapter-highlight-230) for diagram nodes, connections and entity rows.
- **2.4.0** lets trace, what-breaks, trace-diff, event-model, C4 and rollout sections draw any graph chart kind.
- **2.5.0** supports curated C4 Lanes and Journeys as optional views.
- **2.6.0** requires an [animated overview](authoring.md#author-an-animated-overview).
- **2.7.0** supports [composed overviews](authoring.md#composed-overviews-270).
- **2.8.0** lets a story stop carry authored [stop motion](authoring.md#stop-motion-280).
- **2.9.0** supports [typed review scenes](authoring.md#typed-review-scenes-290) and [authored architecture metadata](authoring.md#authored-architecture-atlas-290). Use the [complete pickup review](examples/v2.9.0.json) with a manifest that explicitly declares this schema.
- **2.10.0** supports [branching openings](authoring.md#branching-openings-2100) and [change comparisons](authoring.md#change-comparison-2100). Try a decision in [GitHub triage](examples/v2.10.0.json) or swipe between Before and After in [Replace the cache](examples/change-comparison.json).

Renderers **2.8.0** and **2.8.1** accept exact schemas **2.0.0** through **2.9.0**. Renderers **2.7.0** and **2.7.1** accept exact schemas **2.0.0** through **2.7.0**. Earlier renderers reject schemas **2.6.0** and **2.7.0**.

Check the selected artifact's manifest and use its exact schema catalogue and API, never a newer guide with older pinned assets. A renderer version string alone grants no capability. Earlier artifacts lack later schema capabilities. For example, renderer `2.1.0` does not accept schema `2.2.0`.

The browser API has six members. In this source, page mode opens every inspection, Evidence and architecture detail full screen with its own scroll area. Embedded mode opens them as a centered modal over the current story with no dimming. The architecture menu opens a retained map at any story stop. Older published assets keep their own layout. Inspection, Evidence and Full view lock background scrolling on the root and body but keep native modal scrolling and nested return. Short natural diagrams stay proportional; long content can still scroll.

The walkthrough page offers **Light** and **Dark**. It follows the system setting when there is no recognised saved scheme and only writes a preference when the reader picks an appearance. A saved legacy scheme still opens and shows its matching Light or Dark state. Tabs on the same host origin follow recognised changes without resetting the story, reader selection or diagram viewport. An ordinary reader opened from a different stop starts from its authored choice. Architecture retains its viewport and choices by level and pane. Fixed layers stack above typical host navigation, and guided notes stay clear of controls.

Earlier artifacts keep their own schemas, examples and assets. Installing an approved artifact does not promote a pointer or change a consumer pin. Native collector acceptance remains parked.

Native format stays exact **1.0.0** and is not a browser payload schema.

## Loading the assets

1. Verify `manifest.json` and the final asset bytes before use.
2. Select an approved immutable base URL, such as `https://approved-host.example/releases/X.Y.Z/`. This is an illustrative address, not an approved public host.
3. Load `renderer.css` and `renderer.js` from that exact directory. Set each `integrity` attribute to its own manifest value; retain `crossorigin="anonymous"` and `referrerpolicy="no-referrer"` on both elements.
4. Wait for both loads to succeed before mounting. Do not retry with unhashed assets after failure.

The following is an HTML **snippet**, not a complete host. Replace the uppercase placeholders with the approved immutable URLs and manifest integrity strings:

```html
<link
  rel="stylesheet"
  href="VERSIONED_BASE/renderer.css"
  integrity="CSS_SHA384"
  crossorigin="anonymous"
  referrerpolicy="no-referrer"
/>
<script
  defer
  src="VERSIONED_BASE/renderer.js"
  integrity="JS_SHA384"
  crossorigin="anonymous"
  referrerpolicy="no-referrer"
></script>
```

Host policy: the CSS embeds fonts as data URLs. Permit `font-src data:` to load them without remote font access. Keep the restrictive default policy, asset integrity and no-referrer settings. If policy blocks embedded fonts, check the system-font fallback at desktop and phone widths. For a page that already exists, refresh authored destinations and, after release approval, pin both intended immutable assets and rebuild the page. Updating Studio alone does not update a published page.

The JavaScript and CSS are a self-contained pair: no package imports, runtime chunks, remote fonts or React setup are required. Importing the script does not scan or mount the document. This release uses Pele, not a runtime engine switch or automatic backup. Replacing either asset requires a new renderer release, never an in-place correction.

## Browser API

Renderer `2.9.0` exposes exactly the six members below on `window.AquaCutterRender`. Release verification expects `mountDiagram` on every renderer after `1.0.0`, and `mountStoryFigure` and `mountGuidedTour` whenever the artifact's own schema catalogue declares `2.2.0`. Earlier artifacts keep their own three or four members.

| Member                                                         | Result                                                                              |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `rendererVersion`                                              | Actual package-derived build version as a string                                    |
| `validateWalkthrough(json)`                                    | `{ ok: true, data }` or `{ ok: false, issues }`                                     |
| `mountWalkthrough(container, json, options?)`                  | Promise of `{ ok: true, handle }` or `{ ok: false, issues }`                        |
| `mountDiagram(container, { source, description }, { scheme })` | Promise of `{ ok: true, handle }` or `{ ok: false, issues }` for one diagram reader |
| `mountStoryFigure(container, json, { scheme })` | Promise of `{ ok: true, handle }` or `{ ok: false, issues }` for one story figure |
| `mountGuidedTour(container, json, { scheme, root?, applyState?, onExit? })` | Promise of `{ ok: true, handle }` or `{ ok: false, issues }` for one [guided tour](#guided-tour-mounts); call `handle.start()` to begin |

Supply a JSON string and an empty dedicated `HTMLElement`. Validation checks structure, bounds and relationships without DOM changes. Mounting repeats validation, renders and sanitizes every diagram, resolves all targets and only then installs the reader. Validation success is not mount success, including for hidden or unselected diagrams.

The following is a JavaScript **snippet** inside a trusted async bootstrap, after both verified assets load. `json`, `container`, `fallback`, `failureNotice` and `saveHandle` are host-owned values, not library exports:

```js
const mounted = await window.AquaCutterRender.mountWalkthrough(container, json, {
  mode: "embedded",
});
if (mounted.ok) {
  fallback.hidden = true;
  saveHandle(mounted.handle);
} else {
  failureNotice.hidden = false;
}
```

Options are `{ mode: "embedded" }` (the default) or `{ mode: "page" }`. Embedded mode themes only the reader. Page mode also themes the document canvas and gutters; choose it only when the walkthrough owns the page. It restores its previous document attributes on teardown or failed mounting without rewriting host inline styles.

Keep the successful handle and call `handle.unmount()` before removing or replacing the reader. Teardown is idempotent and releases owned DOM, listeners, observers, dialogs, page theme and scroll locks without releasing host-owned locks. Source replacement means unmount and mount again; no update or public selection API exists. Only one active walkthrough per document is supported. An occupied container is rejected without replacing its contents.

Each issue has only `{ code, path }`. An empty path means a root failure; input values, raw engine errors and stacks are not returned.

| Code                  | Meaning                                                                                     |
| --------------------- | ------------------------------------------------------------------------------------------- |
| `invalid-json`        | JSON could not be parsed                                                                    |
| `unsupported-version` | Schema version is not declared by this release                                              |
| `unsupported-lens`    | Lens is not available in that exact version                                                 |
| `invalid-data`        | Invalid shape, unknown field or relationship                                                |
| `limit-exceeded`      | Exceeds a byte, line, string length, array size, property count or numeric upper bound       |
| `invalid-diagram`     | Mount-only unknown type or header, header/kind mismatch, parsing rejection or empty diagram |
| `invalid-target`      | Mount-only ambiguous or unresolved sanitized target                                         |
| `render-failed`       | Mount-only occupied container or unexpected rendering failure                               |

Do not infer success from a partial page or reinterpret a programming defect as invalid authored data.

### Diagram mounts

A documentation host can mount one diagram reader per Mermaid block, with many readers on one page. The following is a JavaScript **snippet** inside a trusted async bootstrap, after both verified assets load. `container`, `source`, `description`, `fallback` and `saveHandle` are host-owned values:

```js
const mounted = await window.AquaCutterRender.mountDiagram(
  container,
  { source, description },
  { scheme: "flexoki-light" },
);
if (mounted.ok) {
  fallback.hidden = true;
  saveHandle(mounted.handle);
}
```

- `container` must be an empty dedicated `HTMLElement`.
- `source` must be a diagram type that Pele detects as one of its 33 built-in types. Unknown or malformed source returns `invalid-diagram`. It is limited to 8192 UTF-8 bytes and 256 lines.
- `description` is required, nonblank and limited to 2048 UTF-8 bytes. It is the diagram's accessible name.
- `scheme` is a required colour scheme slug. No other input or option fields are accepted.

The reader shows the canvas, zoom controls, Fit, 1:1 and Full view, with no caption, source disclosure or appearance control. The host is the only scheme control. A diagram mount never themes the document root or body, and makes no network requests or storage writes.

A failure returns exactly one `{ code, path }` issue and changes nothing in the container, so the host keeps its own readable source fallback. `invalid-data` and `limit-exceeded` use path `/source`, `/description`, `/scheme` or `""`. `invalid-diagram` uses `/source`. `render-failed` uses `""` for an occupied container or an unexpected rendering failure.

Keep each successful handle. `handle.setScheme(slug)` switches only that reader and any open Full view, keeps its zoom and position, and returns `true`; an unknown slug or a call after teardown changes nothing and returns `false`. `handle.unmount()` is idempotent: it closes an open Full view, releases only this reader's scroll lock and leaves the container empty for a new mount. No source update API exists; unmount and mount again.

Diagram mounts and a mounted walkthrough in the same document are unsupported. Use `mountDiagram` on documentation pages and `mountWalkthrough` on separate walkthrough pages.

### Story figure mounts

Use only assets whose own manifest declares exact `2.2.0` and whose browser API exposes `mountStoryFigure`. Renderer `2.1.0` and earlier cannot run this snippet. The complete standalone envelopes and complete walkthroughs for all three families are linked under [Story figures](authoring.md#story-figures).

This JavaScript **snippet** runs inside a trusted async bootstrap after both assets load. `container`, `json`, `fallback` and `saveHandle` belong to the host:

```js
const mounted = await window.AquaCutterRender.mountStoryFigure(container, json, {
  scheme: "flexoki-light",
});
if (mounted.ok) {
  fallback.hidden = true;
  saveHandle(mounted.handle);
}
```

1. Keep an empty dedicated `HTMLElement` separate from the complete host-owned fallback. Supply the complete standalone JSON envelope, not a bare figure or walkthrough.
2. Pass exactly `{ scheme }`, using a known scheme slug. Unknown/extra options return `invalid-data` at `/scheme`.
3. Hide fallback only after success. Keep every field, inventory, link, reference and beat, including inactive items and null positions, available outside the container.
4. Keep the successful handle. `handle.setScheme(slug)` synchronously changes only that reader without resetting selection or replaying. Unknown slugs and calls after teardown return `false` without mutation.
5. Call `handle.unmount()` and restore fallback before replacing/removing the reader. Teardown is idempotent, cancels owned work and leaves the container empty. Mount again for new data or a fresh first-beat selection; no update or programmatic playback API exists.

The Promise result is `{ ok: true, handle }` or `{ ok: false, issues: [{ code, path }] }`, with exactly one issue. Standalone codes are `invalid-json`, `unsupported-version`, `invalid-data`, `limit-exceeded` and `render-failed`; they never include authored values or native errors. Container validity/emptiness is checked first, then JSON type/byte limit/syntax/duplicate keys/version/model relationships, then options and rendering. An occupied container is unchanged; unexpected rendering failure removes owned changes and permits remounting. A figure envelope must declare exact `2.2.0`; missing/non-string versions are invalid data, other strings are unsupported versions.

Multiple figures own independent identifiers, schemes, selections and playback. Figures can coexist with diagram mounts and an embedded-mode walkthrough without theming the host. The existing restriction against diagram mounts beside a walkthrough remains; figure support does not waive it. No new figure Full view, pan/zoom or export API exists. Walkthrough inspection borrows the same retained inline figure instance.

Mounting, selecting beats, theme changes and inspection never autoplay. Play/Pause/Resume/Replay, Previous/Next/Reset, an integer beat range and numbered transcript control finite reader-local presentation. Reduced motion advances whole stills on explicit Play. Each beat lasts its 1700 ms transition, plus any focus hold, or 1 second plus a third of a second per word of its title and explanation if that is longer. This is explanatory pacing, not measured latency. All figures remain **Authored explanation**, never captured execution or performance evidence.

### Guided tour mounts

Pass an empty dedicated `HTMLElement`, a standalone guided tour JSON document and options with a known `scheme` slug. Mounting leaves the tour idle. Nothing starts until `handle.start()`, even if the document enables autoplay.

Optional settings:

- `root`: The `Element` or `Document` to search for `data-tour-anchor` matches for each step's `target` and `after`. The default is the mount container's document.
- `applyState(state, stepId)`: For a step that declares `state`, the tour calls this before looking up the step's anchor, so you can set up the host view first. The callback receives a frozen copy of the step's string-to-string map and the step ID. It can run more than once for the same step, for example when the reader changes their reduced-motion preference. Applying the same state again must have no extra effect. If the callback throws, the tour continues.
- `onExit()`: Runs when the reader chooses Exit or Finish, presses Escape, or presses ArrowRight or PageDown on the last step. The tour ignores key events already handled with `preventDefault()`, keys pressed with Alt, Ctrl or Meta, and keys from dialogs, inputs, text areas, select menus or editable content outside the tour layer. The tour also ignores arrow and page keys pressed with Shift. Calling `handle.exit()` on a running tour calls `onExit`; calling `handle.unmount()` does not.
  If focus is in the mount, on the page body or absent, the tour first tries to return focus to the connected element saved when the tour began. It leaves focus elsewhere alone and still calls `onExit`. Unmounting does not restore focus.

An unknown option key or a callback value other than a function or `undefined` returns `invalid-data` at `/<key>`.

Keep the successful handle:

- `handle.start(stepId?)` starts or restarts at the named step, or at the first step if omitted. It returns `true` on success and `false` for an unknown ID.
- `handle.exit()` ends a running tour and leaves the mount ready to start again. It does nothing while idle.
- `handle.setScheme(slug)` sets the mount's colour scheme without restarting the tour. It returns `true` on success and `false` for an unknown slug.
- `handle.unmount()` removes the tour, cancels its work and empties the container. It is safe to call any handle method on an unmounted tour: `start` and `setScheme` return `false`; `exit` and `unmount` do nothing.

## Capabilities and limits

The [guide](authoring.md) explains required summary-first stories, supporting readers and evidence/domain panels in schemas `2.0.0` (default) and `2.1.0`, including diagram-free Recovery, Decision Table, Identity and Rollout. Schema `2.2.0` inherits those capabilities and adds diagram-free story figures, the guided tour and explainer sections; neither earlier schema admits them. Briefs own the stream; labelled inspection actions open retained full readers. Older payloads require their matching pinned release and are rejected here, never auto-converted. All 33 Pele built-in diagram types render through `mountDiagram`, and through the general diagram section and native C4 levels in schema `2.1.0` (see [Diagram section](authoring.md#diagram-section)). TraceDiff keeps flowchart or sequence; WhatBreaks and EventModel require flowcharts. The shared viewer supports pan, zoom, Fit, 1:1, Full view, pointer and keyboard inspection. C4 drills, architecture companions, pins and the manual Tour use exact authored addresses, not inferred source relationships.

Recovery presents operation tabs and an ordered ledger of supplied knowledge, retained intent, literal budgets and conditional alternatives. It never retries, polls or executes an action, treats unknown as failure, or turns a park into resolved work. All operation choices and fields must remain in the complete host fallback; see [Recovery authoring](authoring.md#recovery).

Decision Table presents ordered rule matrices, native table/case choices, authored first-match or unique declarations, complete outcomes/reasons/effects and an explicit unmatched result. It never evaluates predicates, derives matches, proves exclusivity/coverage or verifies a credential. Every inactive table, rule, case, reference and effect belongs in complete fallback; see [Decision Table authoring](authoring.md#decision-table).

Identity presents native identity/pair choices, raw/normalized ingredients, literal supplied schemes/encodings/keys, declared same/different/unknown relations and a complete lifetime ledger with optional scheme evolution. It never generates, hashes, normalizes, looks up or verifies identities or remote effects; equal keys do not infer sameness. Every inactive identity/pair/sample/value and all absence labels belong in complete fallback; see [Identity authoring](authoring.md#identity).

Rollout presents ordered authored snapshots, native rollout/phase choices, gates with separate supplied evidence/source, existing/new work, complete rollback obligations, every coexistence combination and release-together group. It never deploys, infers readiness or compatibility, compares versions or verifies claims. All inactive phases and all absence notices belong in complete fallback; see [Rollout authoring](authoring.md#rollout). The complete default example is synthetic, not a live release or operational approval.

All authored strings are inert text. Cosmetic source highlighting never executes, fetches or verifies them. References, coverage, expected results, dependency pins, classifications and narration are authored claims, not passing tests, observed telemetry, replay results or security guarantees. There is no arbitrary Mermaid-family support, source fetching, inferred diff, automatic migration or analytics. The only storage write is the walkthrough page's chosen colour scheme slug, under the `localStorage` key `aqua-cutter:scheme` on the host's origin. Diagram, story figure and guided tour mounts write nothing.

## Host security and fallback duties

- Keep complete readable fallback visible until mounting succeeds. Preserve every section, source, reference and unselected item for disabled JavaScript, offline use, unavailable assets, integrity rejection and mount failure. A selected tab alone is not complete fallback.
- Escape fallback HTML. Preserve decoded text exactly, including leading line feeds and carriage returns: put strings inside nested `<pre><code>` elements, escape HTML first, then encode CR as `&#13;`. This avoids HTML newline stripping and CR normalization. Keep the complete readable fallback outside the empty mount container, hide only on success and restore on teardown.
- Escape embedded JSON separately, including `<`, so authored closing-script text cannot become executable markup. Never insert authored content as trusted HTML.
- Use Hypertext Transfer Protocol Secure (HTTPS) and Subresource Integrity (SRI) on both assets. Retain anonymous cross-origin loading, the host's required cross-origin resource-sharing (CORS) responses and no-referrer loading policy.
- Retain a restrictive Content Security Policy (CSP), including `connect-src 'none'`, blocked forms and base URLs, and only approved script/style resources. The viewer requires controlled style attributes. Authorize a trusted bootstrap explicitly; do not relax the policy to admit arbitrary inline scripts.
- Dialogs, Full view, the Tour dock and other fixed layers stack from `z-index` 10000000 in a fixed order, above typical host navigation and sidebars. A host that needs them elsewhere sets `--aqua-layer-base` on an ancestor, such as `:root`.
- Asset requests carry no credentials or private walkthrough data. A trusted renderer can read its page: integrity proves byte identity, not harmlessness.
- Discovery does not authorize a content delivery network (CDN), public assets on private pages, private-content publication or telemetry. Host approval, authentication and production security acceptance remain separate.

The renderer does not fetch release metadata at runtime. Discovery belongs to the consuming tool, outside the browser and payload. See the [consumer selection protocol](authoring.md#consumer-selection-protocol). Fixed synthetic examples demonstrate authored content; they are not execution evidence or an arbitrary-data private publisher.

Publication needs explicit approval and a future destination-specific deployment adapter. These documents and local verification do not implement remote publication, promotion or rollback.
