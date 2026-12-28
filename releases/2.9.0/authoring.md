# Authoring walkthroughs

[Release instructions](README.md) explain asset loading, API results, teardown, fallback and host security. Use this release's own schemas and complete examples, not documentation from a moving default branch.

## Version selection

The table lists the exact schemas in this checkout. The catalogue default remains **2.0.0**, but every payload must name its version. Story figures start at **2.2.0**. Select matching assets and schemas from an approved release; its own manifest and API govern its capabilities. Walkthroughs still require authored story metadata and older payloads are not converted. Renderer and payload versions are separate; keep renderer selection metadata outside the payload. Complete examples are synthetic inputs, not native collector acceptance or permission to change a release selection.

| Schema version            | Capability                                                                                           | Schema                                         | Complete example                                  |
| ------------------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------- | ------------------------------------------------- |
| 2.0.0                     | Summary-first stories, all readers and evidence/domain panels, pins and CodeLens limits              | [schema](schema/walkthrough.v2.schema.json)    | [complete example](examples/v2.0.0.json)          |
| 2.1.0                     | Everything in 2.0.0, plus the General diagram section for all 33 built-in types and native C4 levels | [schema](schema/walkthrough.2.1.0.schema.json) | [complete example](examples/v2.1.0.json)          |
| 2.2.0 | Everything in 2.1.0, plus authored story figures, the guided tour and explainer sections | [schema](schema/walkthrough.2.2.0.schema.json) | [complete flow walkthrough](examples/v2.2.0.json) |
| 2.3.0 | Everything in 2.2.0, plus a guided tour chapter `highlight` that points at a diagram node, connection or ER row | [schema](schema/walkthrough.2.3.0.schema.json) | [complete highlight walkthrough](examples/v2.3.0.json) |
| 2.4.0 | Everything in 2.3.0, plus any chart kind with nodes and connections in Trace, What breaks, Trace diff, Event model flows, C4 levels and Rollout maps | [schema](schema/walkthrough.2.4.0.schema.json) | [complete chart-kinds walkthrough](examples/v2.4.0.json) |
| 2.5.0 | Everything in 2.4.0, plus optional C4 Lanes and Journeys | [schema](schema/walkthrough.2.5.0.schema.json) | [complete architecture walkthrough](examples/v2.5.0.json) |
| 2.6.0 | Everything in 2.5.0, plus a required animated overview | [schema](schema/walkthrough.2.6.0.schema.json) | [Reopen journey](examples/v2.6.0.json) and [staged rollout](examples/animated-overview-rollout.json) |
| 2.7.0 | Everything in 2.6.0, plus composed overviews | [schema](schema/walkthrough.2.7.0.schema.json) | [Composed reopen walkthrough](examples/v2.7.0.json) |
| 2.8.0 | Everything in 2.7.0, plus optional stop motion on a story stop | [schema](schema/walkthrough.2.8.0.schema.json) | [Stop motion walkthrough](examples/v2.8.0.json) |
| 2.9.0 | Everything in 2.8.0, plus typed review scenes and authored architecture topics, roles, boundaries and proposals | [schema](schema/walkthrough.2.9.0.schema.json) | [Pickup review](examples/v2.9.0.json) |
| 2.10.0 | Everything in 2.9.0, plus change comparisons and optional chapter decisions on a composed route | [schema](schema/walkthrough.2.10.0.schema.json) | [GitHub triage](examples/v2.10.0.json), [Replace the cache](examples/change-comparison.json) |

In exact schema `2.5.0`, add `alternateViews` to a C4 section’s `diagram`, `before`, or `after` pane of kind `c4` or `flowchart`. List nodes once in `lanes`, describe directed `relationships`, and give each journey ordered `stops`. To filter the lane drawing, supply `connections` referencing the authored relationship by `from`, `to`, `label` and zero-based `occurrence`. Omit the list for no filter, or supply `[]` for an intentionally empty filter. These are authored explanations, not recorded executions. Native pins and drills still use the original diagram. Check the selected release manifest: published renderer 2.5.0 does not include this newer wire contract.

Pre-release labels and undeclared versions are rejected, never promoted or migrated. The complete contract retains the sixteen-section and 256 KiB caps. Feature examples retain their full data and qualifications; unavailable fallback is not acceptance.

Additional complete synthetic inputs under the same contract:

- [Evidence path](examples/evidence-path.json)
- [Nested call-flow diff](examples/call-flow-diff.json)
- [Test reachability](examples/test-reachability.json)
- [Public surface delta](examples/public-surface-delta.json)
- [Async task scopes](examples/async-task-scopes.json)
- [Critical-path waterfall](examples/critical-path-waterfall.json)
- [Query-plan diff](examples/query-plan-diff.json)
- [Transaction conflict](examples/transaction-conflict.json)
- [Validity envelope](examples/validity-envelope.json)

Complete synthetic examples by focus:

- [trace-diff](examples/trace-diff.json)
- [trace](examples/trace.json)
- [code-lens](examples/code-lens.json)
- [what-breaks](examples/what-breaks.json)
- [lifecycle](examples/lifecycle.json)
- [c4](examples/c4.json)
- [event-model](examples/event-model.json)
- [contracts](examples/contracts.json)
- [corpus](examples/corpus.json)
- [impact](examples/impact.json)
- [telemetry](examples/telemetry.json)
- [tradeoffs](examples/tradeoffs.json)
- [data-flow](examples/data-flow.json)
- [tour](examples/tour.json)
- [section-capacity](examples/section-capacity.json)
- [pins](examples/pins.json)
- [code-limit](examples/code-limit.json)
- [recovery](examples/recovery.json)
- [decision-table](examples/decision-table.json)
- [identity](examples/identity.json)
- [diagram](examples/diagram.json) (2.1.0)
- [native-c4](examples/native-c4.json) (2.1.0)

## Author an animated overview

Use exact `schemaVersion: "2.6.0"` for new walkthroughs once the pinned artifact declares it. The overview starts paused and keeps its Playback time separate from scenario readouts and from the detailed readers. The reopen and rollout examples are synthetic authored explanations, not execution evidence. Older inputs keep their original opening.

1. Set `animatedOverview.title`, `durationMs` (at most 120,000), `layout`, and 2–16 ordered `chapters`. Start at `atMs: 0` and leave at least 2,700 ms per chapter, including the last.
2. Bind readouts, milestone strips and status rows to state tracks. A status can also bind a step or linear progress track. Every track starts its ordered cues at zero and settles by the last chapter's start. Use every declared track and state value. A milestone track visits each value once in declaration order.
3. Use 1–8 blocks. An optional `flow` points to an existing flow StoryFigure section, not a second copy. Pair each chapter with a beat by order (up to eight with a flow). The whole flow stays on one fixed map; tokens move one link at a time, and each token keeps its role colour. Name a status block with a token's `id` to give its legend entry that token's colour key. Use `focus` to mark an occupied place for a chapter. A `terminal` names a token and the beat where it stops or completes. Keep that token on the same place for the remaining beats. `split` needs a flow and at least one other block. One milestone strip can paint `bands` behind its own labels; in `split` the strip forms the stage's footer.
4. Give readers complete, readable HTML before mounting. Include the open **Expand details**, changes, overview transcript, exact references and full sections. Hide it only once both pinned assets are usable and mounting succeeds. Restore it on teardown. Embed original UTF-8 JSON as inert Base64 and escape HTML fallback separately. Keep the mount paused across a persisted page departure; unmount on a non-persisted departure.

Trusted hosts can use their own stylesheet under their own Content Security Policy. Target `.aqua-animated-overview` and the `data-overview-block`, `data-overview-tone` and `data-overview-milestone` hooks. Missing tone is `neutral`; milestone states are `past`, `current` and `upcoming`. Set `--aqua-overview-accent`, `--aqua-overview-band` and `--aqua-overview-status-background` for paint only, not layout. The data does not carry CSS or markup.

### Composed overviews (2.7.0)

1. Set `layout: "composed"`, a `title`, and a `frame`: `top` puts the current chapter above the stage; `aside` puts the chapter list beside it when there is room.
2. Declare 1–4 `blocks` of type `route` or `timeline`. List each block once in `stage`, either on its own row or in a `{ "side": ["first", "second"] }` pair.
3. For a route, give each node a separate `lane` and `step`. Link two nodes in the same block. Give a moving subject an `at` map from chapter IDs to node IDs; each move needs a visible chain of links in the direction of travel.
4. For a timeline, use `axis.format: "clock"` with whole minutes from midnight, or `"ordinal"` for a numeric scale that only labels the markers. Set `now` independently of playback; use `nowLabel` if the cursor should show a different label.
5. Write 2–16 `chapters` with a `title`, `text` and a `focus` block ID. A chapter can mark up to four visible elements in that block. Without `ms`, a chapter stays 1 second plus a third of a second per word of its title and text, from 2,000 to 15,000 ms. Set `ms` (2,000–15,000) only to override that.

Block and element IDs must be unique; chapter IDs form a separate namespace. A chapter map keeps its latest value until another chapter sets it. `appear` hides an element until the named chapter, and `recede` fades it from the named chapter onward. The overview transcript uses the same data. `stacked` and `split` keep the `2.6.0` timed contract.

#### Report tray

Give each input a fixed lane. These two entries from a route’s `nodes` show the third slot and the join. Keep each label, tag and note to 1–60 characters of plain text.

```json
[
  {
    "id": "worker-2", "label": "Results", "step": 1, "lane": 2,
    "tag": { "start": "Queued", "out": "Reviewing", "last": "Awaiting confirmation", "ready": "✓ Received" },
    "tone": { "start": "neutral", "out": "accent", "last": "warning", "ready": "success" }
  },
  {
    "id": "join", "label": "Compare", "step": 2, "lane": 1,
    "tag": { "start": "Pending", "wait": "Blocked", "ready": "Active", "combine": "Completed" },
    "note": { "start": "0/3 · Not ready", "pair": "0/3 confirmed · 2 awaiting", "wait": "2/3 · Results missing", "last": "2/3 · Results unconfirmed", "ready": "3/3 confirmed" }
  }
]
```

Send the first two subjects to `join` at `pair` and confirm both at `wait`. Send Results at `last` and confirm it at `ready`. Tags appear at chapter entry, so a return and its receipt need separate chapters. Keep notes short and mark up to four cards, the slots plus the join or output, so a phone shows them together.

At `combine`, send one finding to the output and keep all three receipts. If the pin lacks `composed`, show a still or text naming each input, its confirmation state, the total and what blocks comparison.

#### Day ruler

Use one `timeline` for both candidates. This long day uses elapsed hours, not a clock or measured latency. Keep the final hour one twenty-fifth of the axis.

```json
{
  "id": "day",
  "type": "timeline",
  "title": "Long day · elapsed hours",
  "axis": { "format": "ordinal", "start": 0, "end": 25 },
  "markers": [
    { "id": "start", "at": 0, "kind": "fixed", "label": "0 · Start" },
    {
      "id": "fixed",
      "at": 24,
      "kind": "fixed",
      "label": "24 · Fixed cutoff",
      "tone": { "testa": "accent", "failed": "stopped" }
    },
    {
      "id": "midnight",
      "at": 25,
      "kind": "fixed",
      "label": "25 · Next midnight",
      "tone": { "testa": "neutral", "repair": "accent", "pass": "success" }
    }
  ],
  "spans": [{ "id": "last", "start": 24, "end": 25, "label": "Last hour", "tone": "neutral" }],
  "now": { "testa": 24, "repair": 25 },
  "nowLabel": {
    "testa": "A · Testing",
    "failed": "A · Row missed",
    "repair": "B · Proposed",
    "testb": "B · Rechecking",
    "pass": "B · Row included"
  }
}
```

Name both numbers in the fixed labels. Move only the cutoff. A misses the row at 24½ hours. B covers `[24,25)` and excludes the next day. Report success only at `pass`. Keep the ordinary Friday control in the caption: both cutoffs coincide there. If the pin lacks `composed`, use a still or text with both boundaries, the missed row and the verification state.

#### Decision with a result

Use `composed` and `chapter-decisions` together. In `/workflow-incident`, the stage title identifies a simulation. One Rollback card owns the current version and status. The two links describe possibilities. Only the case buttons answer the prompt; Inspect leaves it open.

These fragments use the helpers in `demo/branching_walkthroughs.ts`. `node` starts each tag at Pending and maps Pending, Active, Blocked, Completed and Skipped to neutral, accent, warning, success and quiet. `link` joins the endpoint IDs with `-to-`.

```ts
const fork = {
  ...node("proposal", "Rollback", 3, {
    proposal: "Active",
    operator: "Blocked",
    verify: "Active",
    resolved: "Completed",
    escalate: "Skipped",
  }),
  note: {
    start: "42 · Live",
    proposal: "42 · Rollback proposed",
    operator: "42 · Waiting for approval",
    verify: "41 · Rechecking",
    resolved: "41 · Recovery verified",
    escalate: "42 · Escalating",
    unresolved: "42 · Unresolved",
  },
};
const destinations = [
  node("check", "Verify", [4, 0], { verify: "Active", resolved: "Completed", escalate: "Skipped" }),
  node("escalation", "Escalate", [4, 2], {
    escalate: "Active",
    unresolved: "Blocked",
    verify: "Skipped",
  }),
];
const alternatives = [
  {
    ...link("proposal", "check"),
    label: "Approve → Verify 41",
    showLabel: "always",
    weight: { start: 0, verify: 80 },
  },
  {
    ...link("proposal", "escalation"),
    label: "Escalate → Keep 42",
    showLabel: "always",
    weight: { start: 0, escalate: 80 },
  },
];
const decision = {
  section: "evidence",
  table: "record",
  mode: "prompt",
  paths: [
    { case: "approve", chapters: ["verify", "resolved"] },
    { case: "escalate", chapters: ["escalate", "unresolved"] },
  ],
};
```

Attach `decision` to `operator`. Give each subject ``at: { start: "dispatch", out: `worker-${i}`, last: "join" }`` for its index `i`. Extend only the first subject’s map with `{ proposal: "proposal", verify: "check", escalate: "escalation" }`. Use these `mark` arrays on the chapters:

| Chapters                 | `mark`                                                 |
| ------------------------ | ------------------------------------------------------ |
| `start`                  | `["dispatch"]`                                         |
| `out`                    | `["worker-0", "worker-1", "worker-2"]`                 |
| `last`, `ready`          | `["join"]`                                             |
| `proposal`, `operator`   | `["proposal", "check", "escalation"]`                  |
| `verify`, `resolved`     | `["proposal", "check", "proposal-to-check"]`           |
| `escalate`, `unresolved` | `["proposal", "escalation", "proposal-to-escalation"]` |

At the prompt, both destinations have equal emphasis and neither link is marked. A chosen link thickens and keeps its weight through the verdict. Approve, check that 41 is rechecking, then advance to verified recovery. Rewind to the prompt and escalate: 42 stays live and unresolved. With a pin lacking `chapter-decisions`, use a still or text showing the pending simulation and both conditional sequences.

### Branching openings (2.10.0)

Choose `chapter-decisions` only if the pinned renderer's authoring pack offers it. In [GitHub triage](examples/v2.10.0.json), **Apply policy** uses cases from `policy` / `triage`. Both prose and a covered bug lead to Direct, but only the bug runs the existing test. **Approve this plan?** waits for one answer from `policy` / `approval`:

```json
{
  "section": "policy", "table": "approval", "mode": "prompt",
  "paths": [
    {"case": "approve", "chapters": ["approved-edit", "verify"]},
    {"case": "hold", "chapters": ["held"]}
  ]
}
```

Put this `decision` on the chapter, not on a stop. Use `case` for an assessment (starts at the table’s `initialCase` or first case) and `prompt` for a required choice (at least two cases, no default). Give each case exactly one path, even when it is unmatched. Declare matches and the first winning rule on the case; omit `selectedRule` when unmatched. Supply the next action in its explanation. No predicates run; effects, simulated approvals and checks are illustrative only.

- Keep `frame: "top"` and one route with no `appear` or `recede`. Keep alternatives visible. Use at most 16 chapters **in total**, 32 nodes, 48 links, three subjects and 256 KiB. List 1–32 paths per decision and 1–15 later chapter IDs per path, strictly increasing in declaration order. Playback shares the prefix through the first decision. Each list ends the story unless its last entry is another decision. Every later decision belongs to exactly one parent list; ordinary chapters may be shared. Reach every chapter.
- Set `at` for the first dock or use `enter` for entry travel. Each real move on every path needs one unambiguous direct link. Add a chapter for a longer trip. Use simultaneous `at` changes for parallel departures, stagger returns, and write a separate confirmation after all required arrivals. A repair uses a directed back link in a later chapter, not a loop. Without decisions, linear routes retain their existing connectivity rules.
- Pair `tag` and `tone`: Pending / neutral, Active / accent, Completed / success, Skipped / quiet, Blocked / warning, Failed / stopped. Mark an alternative skipped only once excluded. Reserve space for legible labels. When safe geometry is unavailable the reader sees named movements and stills.
- Changing an assessment removes later choices. Going back across a prompt requires another answer. Inspect pauses; browsing a record does not select a path. The mounted transcript follows the selected path. For static fallback present each alternative separately with its cases, effects, chapter text and references. Keep Sandbox review visits independent; never combine stop motion with a review visual.

### Change comparison (2.10.0)

Choose `change-comparison` when readers should watch one architecture change, then compare both sides. Show which services you remove, rename, modify, add or move. Use `trace-diff` for a request path and `c4` for a typed system model. An empty side is refused. Use a plain `diagram` there.

In [Replace the cache](examples/change-comparison.json), `billing` becomes `payments` but keeps its card and link. The cache and its replacement use two cards. You declare the identities, moves and steps. The renderer compares nothing outside the section and never guesses a rename, move or step.

- **Identity.** Give each card its own `id` and supply `before`, `after` or both. Each side needs a `title` and may have a `detail`. Never write a status. No `before` means Added. No `after` means Removed. With both sides, a different `title` means Renamed. Otherwise a different `detail` means Modified. The rest are unchanged. Text must match exactly. A detail missing on one side reads `none`.
- **Links.** Give each link its own `id`, and set `from` and `to` to different cards. Set `in` to `before`, `after` or `both`. Both ends must exist on each named side. To rewire kept cards, write one `before` link and one `after` link. Two links with the same `from` and `to` are refused, even on different sides. With no links, keep the section’s `links` as `[]`.
- **Layouts.** Write rows of card ids. The renderer centres each row. In `before` and `after`, list every card on that side once and no others. In `combined`, list every card once for Swipe.

Choose the step order. Give each step a `kind`, `title` and `text`. List each changed card and each one-sided link in exactly one step:

- `remove`: Removed cards and `before` links. Remove a link in the same step as its first removed endpoint or earlier.
- `change`: Renamed and Modified cards, no links.
- `add`: Added cards and `after` links. Add a link in the same step as its last added endpoint or later.

If any kept card changes place between `before` and `after`, set `move: true` on exactly one step. Otherwise omit `move`. A card changes place when its row or its position relative to the row’s centre changes. Because rows are centred, adding or removing one card shifts the others in that row: `[["a", "b"]]` to `[["a"]]` moves `a`.

Each step needs a card, a link or a move. Omit `cards` or `links` from a step when it would be empty.

**Limits:** 1–16 cards, 0–24 links, at most 6 links into and 6 out of each card. That limit counts `before`, `after` and `both` links together. Use 1–6 rows per layout, 1–4 cards per row, 1–6 steps and 0–16 references. Allow up to 60 characters for card kinds, titles and details and for step titles. Step text allows 240 characters. No text may be blank. Card and link ids start with a lower-case letter, then use only lower-case letters, digits and hyphens, up to 64 characters.

Relationship errors return `invalid-data` with a path. Exceeding the link limit on one card returns `limit-exceeded`. A path ending in `/layouts` alone means cards would overlap or a link has no route. Give the replacement its own place or change the rows.

Keep the required opening `animatedOverview`. Point the stop and its `figure` visual at the same section, and list that section in the stop’s `inspections`. Give the visual and the inspection a `label`. **Animated** plays the steps once and rests at Summary. **Before**, **After** and **Swipe** are still views. **Inspect** opens a text record.

Your host’s HTML fallback must list both sides, the identity pairs, each step in order with old → new values, the links per side and the references, with no controls. The renderer does not supply it; see [host duties](README.md#host-security-and-fallback-duties).

### Check reading time

Readers need about 1 second to notice a chapter, then read about 3 words per second. Check that every chapter stays on screen that long:

```sh
bun run check:reading-time path/to/walkthrough.json
```

The check is advisory. It does not change validation, and an invalid payload exits nonzero. For each chapter that moves on too soon, it prints the chapter's path, its word count (title and text), the time it needs and the time playback gives it. Timed layouts skip the last chapter. Composed openings skip prompts that wait for an answer and the ending of each path. Case decisions with a following chapter are timed. A shared chapter warns once if playback advances too soon on any path. To fix a warning, shorten the text, move the next timed chapter's `atMs` later, or set a composed chapter's `ms`. Story figure beats follow this pace. Without an explicit `ms`, a composed chapter can warn only if the estimate exceeds 15,000 ms.

### Stop motion (2.8.0)

A story stop can carry an optional `motion`. It shows how one change moves through the pinned architecture: a labelled dot travels along edges of the map, one beat at a time. A stop without `motion` stays still.

1. Pin the stop. `motion` is valid only on a stop whose section has a pin; the beats draw on the pin's architecture and level.
2. Add 1–6 `beats`. Each beat has a `label` (the text beside the dot), a `tone` (`action`, `return`, `unknown`, `conflict` or `neutral`) and a `path` of 1–8 edges in travel order.
3. Name each path edge by `from`, `to`, `label` and zero-based `occurrence`, as a pin does. Each edge must start where the one before it ends, and every edge must exist in the pinned architecture and level, in the beat's pane.
4. Set `pane` (`before` or `after`) to show a different pane for the beat. Omit it to use the pin's pane. A pin with pane `single` allows no `pane`.
5. Set `row` to highlight a zero-based row of the stop's visual: a row of `branches`, a step of `steps`, a pane of `compare` or an outcome of `handoff`. A stop with no visual, or a `figure` visual, allows no `row`.
6. Add a `readout` of 1–3 `{label, value}` pairs for the canvas's top line, with unique labels. A beat's `set` lists readout pairs that change when its travel ends; each `set` label names a readout label.

Playback starts when the reader arrives at the stop: a 560 ms lead-in, then each beat's dot travels its path at 0.2 diagram units per millisecond and holds for 800 ms. It plays once and waits. Invalid motion is rejected with a path, never ignored: relationship rules fail validation with `invalid-data`, and a path edge missing from the drawn diagram fails the mount with `invalid-target`. Schemas 2.0.0 through 2.7.0 reject `motion`.

The [complete example](examples/v2.8.0.json) carries motion on four stops. The same motion contract is available in 2.9.0 and 2.10.0. Do not combine stop motion with one of the three review scenes below.

### Typed review scenes (2.9.0)

Choose the scene for the claim you're making, not for the shape of your prose:

- **Redline** (`redline`): supply complete literal `before` and `after` strings. Use it for a changed promise, requirement or decision. The renderer highlights changed words while keeping both strings intact. It does not infer changes to code or architecture.
- **Spotlight** (`spotlight`): name a CodeLens hunk in the stop's primary section. `firstRow` and `lastRow` are inclusive, one-based rows of the displayed diff, including context and deleted rows. They are not source line numbers. Inspect opens the complete hunk with exact source and its coverage declaration.
- **Sandbox** (`sandbox`): name a decision table in the stop's primary section. The optional `initialCase` overrides that table's default; otherwise the table default or first case opens. Inspect carries the current table and case into the full reader. Reset or leaving the stop restores the scene default. Use authored inputs, matches, winners and effects. An unmatched case shows the table's unmatched result; nothing runs.

Give every scene its own `label`. Link its primary reader and any useful companion in `inspections`. Use a flow figure for Transit, a queue or consolidation figure for Machine, and a composed timeline for Timecode. The [complete example](examples/v2.9.0.json) combines all six. Run `bun run demo`, open `/review-story`, then play or step the timeline, inspect the reservation hunk and try an unmatched case. Open **Architecture** above any stop to compare before and after. The example is synthetic and does not certify outcomes.

### Authored architecture atlas (2.9.0)

Enrich a `c4` or `flowchart` pane inside its existing `alternateViews`. Without alternate data, the renderer can project a map from the parsed diagram’s nodes and links. It does not invent journeys, topics or roles. A pane with any enrichment must match the original diagram's node IDs and connection tuples exactly. An enriched flowchart uses the complete parsed label, not a label broken at a display wrap. A curated subset is valid, but its included nodes and edges cannot dangle. Pane IDs, labels and occurrence numbers do not carry over to a different revision.

- Give each lane node its authored `role` if known. Omit it for neutral **Node**. Keep titles, descriptions and technology separate. Up to four lanes and eight journeys are allowed in the new root; earlier roots keep their own limits.
- Use the full relationship `label` for identity. `shortLabel` is an optional display caption; it never selects the relationship. Set `proposed: true` for a declared proposal, not for a change inferred from colour.
- Give each topic a distinct exact `title`, a short `takeaway` and an ordered list of occurrence-qualified `connections`. Across all topics, cover every authored relationship. Repeat a connection across topics if it belongs in both; never repeat it within one topic. A node with no connections remains on Full map and in Find.
- Give each boundary a distinct `title` and list distinct local `nodes`. Frames are disjoint or strictly nested, with the smallest containing frame as parent. Lane order does not imply containment. The atlas may repeat a lane header within frames, but each node has one identity.

**Full map** opens first for supported diagrams. **Locate topic** keeps the topic filter. **All links** reveals every link; press it again to restore the filter, or to hide links when no filter was set. **Full view** starts centred in **Fit screen**. At any zoom, selecting a card opens details immediately and preserves the framing. Only repeated connections with identical endpoints and labels need a visible number: “Link 1 of 2” corresponds to `occurrence: 0`. **Source** shows the original diagram text.

Use **More → Required steps** to ask which components every route between two points must pass through. Optional steps are omitted, so consecutive entries need not have a direct link. **Connection matrix** distinguishes a direct link, an indirect route and no route in the supplied graph. Neither view proves execution.

Before and After show their own data. Diff lists supplied markers and proposals without inventing a combined topology. Review exact titles across revisions before treating them as the same topic or journey.

## Compose a summary-first story

1. Author `story.stops` in reading order. Each stop names an existing non-Tour `section`, a brief `title`, a `takeaway` and labelled `inspections`.
2. Choose at most one compact `visual`: `branches` for alternatives, `steps` for order, `compare` for a declared pair, or `handoff` for carried fields and outcomes. Schema `2.2.0` also allows `figure` for the owning stop's story-figure section. Omit the visual when plain text is clearer.
3. Keep essential qualifications in optional `body`. Preserve exact source, cases, omissions and risk disclosures in the full readers rather than duplicating them in the brief.
4. Link every non-C4, non-Tour reader through an inspection. Every primary section also needs an inspection link, including primary C4 sections. Supporting-only C4 remains available through the map.
5. Bind pins and Tour chapters to story stops, never supporting-only readers. The primary section ID is the stop's anchor; supporting source order does not number the story.
6. Match this contract to an explicitly selected approved renderer release. Do not advertise these fields through an older pinned runtime or rewrite an existing consumer file automatically.

Every new string is nonblank inert text. Titles, takeaways, visual labels and visual text allow 512 UTF-8 bytes; optional body allows 2048. Inspection labels allow 256 bytes. Stops and inspections per stop allow 1–16, with unique primary sections and unique inspection targets within each stop. Reusing a reader from another stop is valid.

Visuals use closed objects from the linked schema: branches have 1–8 `{from,to,tone}` rows; steps have 2–8 `{label,title,detail?,tone}` steps; comparisons have exactly two `{label,lines}` panes with 1–4 lines each; handoffs have `from`, 1–8 `fields`, `transition`, `to` and 1–4 `{text,tone}` outcomes. Tone is `action`, `return`, `unknown`, `conflict` or `neutral`, never a computed verdict. These are safety limits, not narrative targets.

In a walkthrough with an animated overview, the stage shows both traces when the stop would otherwise show only its takeaway. Other full readers open in inspection and retain selections, disclosures, source scroll and diagram viewports. Source references replace the active inspection without changing its original story origin. Eligible detailed readers offer **Compare with architecture** inside inspection; companion architecture inspection returns to that same detail. Nested Full view closes before inspection, which closes before an active Tour. Ordinary Inspect adds no history; a supporting-section hash opens inspection and closing replaces it with the first referencing stop's hash, or the first stop for an unlinked supporting C4.

## Story figures

These are complete synthetic documents using the production demo's cache/repeated-read, eight-job/three-worker and twelve-copy/six-object fixtures. They are not captures, compiler observations, replay results or measured performance. Their authored qualification remains visible in every state. No acquisition is needed to use them.

| Family         | Complete standalone envelope                                       | Complete walkthrough                                                              |
| -------------- | ------------------------------------------------------------------ | --------------------------------------------------------------------------------- |
| Flow/routing   | [flow envelope](examples/story-figure-flow.json)                   | [flow walkthrough](examples/v2.2.0.json)                                          |
| Queue/capacity | [queue envelope](examples/story-figure-queue.json)                 | [queue walkthrough](examples/story-figure-queue-walkthrough.json)                 |
| Consolidation  | [consolidation envelope](examples/story-figure-consolidation.json) | [consolidation walkthrough](examples/story-figure-consolidation-walkthrough.json) |

The [shared figure schema](schema/story-figure.2.2.0.schema.json) owns the standalone envelope and definitions referenced by the new walkthrough schema. Keep the full local dependency closure; canonical HTTPS identifiers name schemas, never remote downloads. The standalone root is not an additional walkthrough catalogue entry. Earlier examples and schemas remain unchanged.

### Choose the surface

1. For a standalone reader, pass the complete `{ "schemaVersion": "2.2.0", "figure": { ... } }` envelope to `mountStoryFigure`. The fragment here only identifies the envelope; use the complete linked JSON files as inputs. See [mounting and teardown](README.md#story-figure-mounts).
2. For a walkthrough, set exact `schemaVersion: "2.2.0"` and add a closed section with `id`, `type: "story-figure"`, `title`, `reason` and `figure`. Include the normal complete walkthrough metadata and `story.stops`; a bare section is not a walkthrough.
3. For an inline figure, set the stop's visual to `{ "type": "figure", "label": "Authored explanation", "section": "figure" }`. Its section must equal that stop's primary section and resolve to a story-figure section. The label is authored text, not a playback instruction.
4. Include inspection links for the primary figure and every supporting figure. A figure without its own stop stays parked until inspected. A figure-only walkthrough needs no diagram or placeholder map.
5. Pins and Tour chapters target the story section, never a beat, item or worker. They reveal the stop without choosing its beat or starting playback. Inspect pauses the inline player. It shows the last settled snapshot, changed positions, every authored snapshot and the references. A supporting figure opens its first snapshot. Close restores focus without changing selection or local scroll.

### Common fields and inclusive bounds

Every figure supplies `kind`, `id`, `title`, `description`, `claim`, `qualification`, `references` and `beats`, plus its family's inventories. Every beat has `id`, `title`, `explanation` and complete `positions`. References have literal `label` and `value`; nothing is fetched or authenticated. Unknown fields, authored coordinates, dimensions, styles, timing, HTML/SVG and executable timelines are not supported.

| Field                                                 | Inclusive bound                                                              |
| ----------------------------------------------------- | ---------------------------------------------------------------------------- |
| Figure, beat, item, link and container IDs            | 1–64 characters, `^[a-z][a-z0-9-]{0,63}$`                                    |
| Titles, display labels, claim and figure visual label | Nonblank, at most 512 UTF-8 bytes                                            |
| Description, qualification and beat explanation       | Nonblank, at most 2048 UTF-8 bytes                                           |
| References                                            | 0–32; nonblank label at most 256 bytes, nonblank value at most 2048 bytes    |
| Beats                                                 | 2–8                                                                          |
| Flow places, queue workers, consolidation objects     | 1–8 each                                                                     |
| Flow links                                            | 0–16; label may be empty, at most 512 bytes                                  |
| Flow tokens, queue tasks                              | 1–64 each                                                                    |
| Consolidation copies                                  | 1–128                                                                        |
| Consolidation containers                              | 1–16 total; 1–8 visible per beat                                             |
| Queue available workers                               | 0–8 per beat, drawn without duplicates from the declared workers             |
| Positions per beat                                    | Exactly one per declared token, task or copy, including inactive occurrences |
| Standalone envelope or complete walkthrough           | At most 256 KiB UTF-8                                                        |
| Walkthrough sections                                  | 1–16, including figures and Tours; all inherited bounds still apply          |

Byte limits count encoded UTF-8, not characters. IDs are unique within each declared collection; their namespaces are local. Repeated display labels are valid and never establish identity. A figure's ID can repeat across independent mounts. Beat array order is authoritative, never a clock or a scheduler.

### Flow relationships

- Supply ordered `places` and `tokens` as `{ id, label }`, and `links` as `{ id, from, to, label }`. Both endpoints resolve to declared places; repeated endpoint pairs remain distinct links and routes.
- Each beat names every token exactly once as `{ token, at, via? }`. `at` is a declared place or explicit `null`, meaning not shown, not completed or deleted. Omission is not null.
- The first beat forbids `via`. For later beats, moving between different non-null places requires `via` naming a directed link from that token's previous place to its new place.
- Stationary, entering and leaving tokens forbid `via`. Appearance/disappearance uses opacity only; travel follows the exact declared route, not an inferred shortcut. Stable occurrence slots follow declaration order.

### Queue relationships

- Supply `tasks` and `workers` as `{ id, label }`. Each beat supplies `available` worker IDs and every task exactly once in `positions`.
- A waiting/done position is `{ task, state: "waiting" | "done" }` without a worker. A running position is `{ task, state: "running", worker }`; the worker must be declared and available in that beat.
- Available IDs are distinct. Each worker executes at most one task; available workers retain declaration order in the scene.
- Once a task is done it cannot return to waiting/running in any later authored beat. Waiting may move directly to done because snapshots may omit intermediate processing.
- Counts come only from the supplied positions. An incomplete final snapshot stays incomplete; worker availability does not predict speedup, completion time or a successful run.

### Consolidation relationships

- Supply `objects` as `{ id, label }`, `copies` as `{ id, object }` and `containers` as `{ id, label, kind: "pack" | "group" }`. Every copy resolves one immutable declared object identity.
- Each beat supplies distinct declared `visibleContainers` and every copy exactly once as `{ copy, at }`. A non-null `at` names a container visible in that beat.
- `at: null` explicitly removes the copy from illustrated inventory. A removed copy cannot reappear in later authored beats; every object must retain at least one non-null copy in every beat, including the first.
- `pack` means an illustrated storage container. `group` is a conceptual alignment group, not another stored pack. Counts distinguish visible copies, unique object identities and active packs. Repeated labels do not prove deduplication.
- Manual rewind restores the earlier illustrated inventory only; it never undoes an external storage operation.

### Presentation and complete fallback

Standalone figures have Play/Pause/Resume/Replay, Previous/Next, clickable numbered beats and an ordered transcript. Inline figures share the stage controls: Previous and Next move between stops, the slider seeks within a figure, and Inspect opens its history. Both surfaces have a labelled integer range and Playback options for Reset and Reduce motion. Mount, theme changes, inspection and return never autoplay. Playback is finite, stops at the last beat and gives each beat its 1700 ms transition, plus any focus hold, or 1 second plus a third of a second per word of its title and explanation if that is longer. This is explanatory pacing, not measured latency. Pause freezes scheduling and cosmetic motion; manual selection cancels motion and shows an exact authored snapshot. Reduced motion advances whole stills only on explicit Play.

Visibility loss pauses without auto-resume. Collapse, navigation, surface transfer and unmount cancel work. Selection and local scroll survive inspection and theme changes; replacement data starts at its first beat. Missing native animation support or effect failure leaves the selected static beat and usable manual controls. Layout is renderer-owned, with wrapped text and local scrolling for dense scenes, not document-wide horizontal scrolling. Figures add no Full view, pan/zoom or export controls.

Keep **Authored explanation**, the supplied qualification, claim and every literal reference. Motion does not execute a system, authenticate evidence or interpolate domain values. Viewing/playback adds no content requests, uploads, storage writes, source logs or remote fonts/assets, and does not relax the host's Content Security Policy.

The host must retain complete fallback **outside the empty mount container**: every metadata field, inventory, link, reference, beat, available/visible list and position, including inactive occurrences and explicit nulls. For walkthroughs include all sections and the figure visual reference too. Do not replace full data with the currently selected beat. Keep fallback visible for disabled JavaScript, failed loading or mounting; hide only after success and restore on unmount.

Escape every string as inert text. Nest `<code>` inside `<pre>` to preserve leading LF; escape HTML first, then encode carriage returns as `&#13;` so HTML parsing does not normalize them. Do not trim narration or references. Escape embedded JSON separately, including `<` and closing-script text; authored HTML-like strings must never become markup. The complete examples deliberately retain leading LF and CR in references/explanations. Valid schemes, per-reader `setScheme`, idempotent unmount/remount and coexistence duties are specified in the [host guide](README.md#story-figure-mounts).

## Explainer sections

Schema `2.2.0` adds four sections and an optional map on Rollout. Each one holds 1 to 16 models with an optional `initial…` id, and supports the shared lens choice that tours use. The [complete explainer walkthrough](examples/explainers.json) uses all five, one story stop each. Every value is authored; the renderer runs and measures nothing.

| Section | Author supplies | Renderer works out |
| --- | --- | --- |
| `state-stepper` | `steppers[]`: `code.lines`, `columns`, optional `rowKey`, and `steps[2..64]` with `event`, `caption`, optional `at`, a 1-based inclusive `lines` range and `rows` | Cells that changed since the previous step, and added and removed rows, matched by `rowKey` or by position |
| `budget` | `budgets[]`: `unit`, `baseline` and `variants[2..4]` of `parts` with `amount` (at most 4 decimal places), `count` and `basis` | Subtotals, totals, and the absolute and percent difference from the baseline |
| `schema-evolution` | `evolutions[]`: `versions[2..8]`, `fields` with a `status` for every version (and `renamedTo` when renamed), and `consumers` with the fields they `uses` | Each consumer's verdict at a version: Breaks, Not yet usable, Works but uses deprecated fields, or Works |
| `knob-table` | `knobs[]`: `setting`, `metrics[1..4]` with `better` (`lower` or `higher`), `points[2..12]` with a result per metric and a `basis`, `chosen` and `rationale` | The best point per metric. Nothing between points is shown or interpolated |
| Rollout `map` | `rollouts[].map.source` (a flowchart) and `phases[].paths`: an exact edge address and a role (`write`, `read`, `shadow` or `off`), plus an optional `invariant` | Connections whose role changed since the previous phase. Connections a phase doesn't list show as not listed |

`basis` is `measured`, `estimated` or `authored` and is shown beside each number. `paths` require a `map`. A path whose edge the flowchart does not draw fails mounting with `invalid-target`.

## Synthetic evidence and domain examples

The nine feature-named examples above reuse the production readers' synthetic data and explicit authored stories. They all use schemaVersion **2.0.0** and are complete inputs, not native projections or actual captures. Maintainers can regenerate only these nine JSON files from the checkout with `bun test/helpers/generate_release_examples.ts`; this performs no acquisition, acceptance check, build or release operation. The base example and historically labelled artifact fixtures are not regenerated. JSON markup is escaped without removing literal bodies; a host must still escape every field and embedded JSON in its complete readable fallback.

Native capture format remains exact **1.0.0**, separate from browser payload versions and absent from the browser schema catalogue. The approved acquisition sequence is explicit effect/resource approval, plan, run, private verification, explicit byte/source selection, then domain projection. These are contract stages, not a claim that the native shipping commands or acceptance are complete. A projection is a fragment: authors supply section metadata and story takeaways/inspection links. Never infer prose from record counts or import private stores, local URLs, compiler/database/process libraries into the browser.

- **Evidence:** keep exact run/source identities, ranges, digests, raw/derived/authored roles, selected/omitted inputs and scope. Claims and supports/refutes/context links are authored. Matched supplied bytes and eligible support do not establish authenticity, truth or private-store integrity. Missing/mismatched imports disclose their empty selected bodies; partial and unattributed evidence stay qualified.
- **Call flow:** preserve both compiler-shaped trees, correspondences, unresolved calls, exact source ranges/excerpts and incomplete/rejected qualifications. A static call possibility is not observed execution. Do not invent roots for rejected extraction.
- **Reachability:** retain the Corpus cases separately from declared test results, observed/static paths and run-level unattributed coverage. Stale sources, unresolved candidates and no supplied path never prove a test did not execute or exhaustive coverage.
- **Surface:** retain both inventories, source selections, diagnostics and independent request/response/other consumer outcomes. Partial inventory is not absence; a compiler consumer counterexample is not behavioural or wire compatibility. Select full result evidence even for zero-use inventories; rejection is not an empty API.
- **Tasks:** retain complete selected event/status bodies and exact source sites. Launch, ownership, tracing, cancellation authority, awaiting and settlement are distinct. Cancellation requested or acknowledged is not completion; malformed/incomplete streams gain no invented clock or closing event. Existing authored Lifecycle states stay separate.
- **Timing:** retain complete streams/status, intervals, prerequisites, exact start/end sites and exclusions. Intervals are not the authored Trace path. Gaps are not dependencies, and the duration model is counterfactual arithmetic, not measured execution or replay.
- **Query plans:** keep both complete selected native plans, metadata, reports and optional ordered/multiset witnesses. Estimates, timing-disabled values, zero/repeated loops and different profiles stay distinct. Missing/failed/incompatible witnesses do not establish equal results; plan costs are not measured duration.
- **Transactions:** declaration evidence selects **authored intent**, separately from raw SQL/parameters/results/events/capture. Declared key intersections are not inferred native read sets or SSI edges. Preserve session/action order, exact witnesses and xid/COMMIT/status uncertainty. A lost commit response is not rollback. Without observations, no capture or ownership journal is bound to the section, so set `cleanup` to `"unconfirmed"`. This example corrects only the synthetic intent role; the owning helper's current raw-role requirement remains an integration blocker, not permission to weaken authored-role validation.
- **Validity:** retain exact request/response roles, selected intent/report/schema/witness/metadata/hex display bodies, diagnostic qualifications and local dependency references. Finite corpus outcomes do not prove schema-language inclusion. Unavailable evidence is not acceptance, and a remote-looking schema ID is not a local file reference or fetch instruction.

All full domain readers belong behind explicit s035 story inspection links, not inside briefs. Evidence item addresses do not become hashes or new story/Tour targets. Preserve the same retained reader, story origin, map, chapter and return selection; do not claim these interactions have passed integration or visual review. Positive admission/mount and native/browser/release proofs remain deferred, including currently blocked optional panels and transaction intent handling.

Fallback must contain every section, inactive case/tree/stream/inventory/witness, uncertainty label and selected literal evidence body, not just the current selection. Keep strings inert, omit dead execution controls, and retain CSP, both SRI hashes, anonymous/no-referrer asset loads and no content requests. Do not substitute a base-only input to conceal a new-domain failure.

## Structures, bounds and source

Schemas define payload structures and bounds. This guide explains use; it does not introduce an alternate payload contract. Validate offline against the complete local schema closure using canonical `$id` identifiers. HTTPS identifiers are names, not permission to fetch a schema. Draft 2020-12 support comes from the validator. Runtime validation adds relationships; mounting additionally resolves sanitized rendered targets and may fail even after schema validation.

Every object rejects unknown properties. JSON is at most 256 KiB. Sections are 1–16. Their source order is authoritative within readers; `story.stops` owns page navigation and numbering. Titles and lead are nonblank, up to 512 UTF-8 bytes; overview changes are 1–12 entries of at most 512 bytes. References are 0–32 records with labels up to 256 bytes and values up to 2 KiB. References are displayed literally, never fetched or verified.

The custom `maxUtf8Bytes` keyword counts `new TextEncoder().encode(value).length`, not UTF-16 code units. The custom `maxSourceLines` keyword counts `value.split(/\r\n|\r|\n/).length`: CRLF, CR and LF split lines, including a final empty row. Limits are inclusive. A schema failure for an upper bound such as `maxProperties` reports `limit-exceeded`. Generating types does not replace these runtime bounds; an offline validator must implement both custom keywords rather than silently ignore them.

Mermaid source is literal inert text: nonblank, at most 8192 UTF-8 bytes (8 KiB) and 256 source lines. Flowcharts start with `graph` or `flowchart`; sequences start with `sequenceDiagram`. Inline `+`/`-` activation notation is supported; standalone activation syntax is not. Under `2.0.0`, only flowcharts and sequences are accepted; `2.1.0` and `2.2.0` accept every Pele built-in type in the general diagram section. No links, images, source fetching or code execution are enabled. Bounds do not promise a rendering deadline for arbitrary graphs.

Section IDs are unique and match `^[a-z][a-z0-9-]{0,63}$`; `overview` and `exact-references` are reserved. Node/endpoint IDs match `^[A-Za-z0-9_-]{1,64}$`. A diagram includes authored description, ordered steps, explicit node/edge changes and optional initial focus. Status values are `added`, `removed`, `moved`, `same`; unmarked elements use same presentation, not an inferred equality verdict.

### Diagram section

Schema `2.1.0`, also inherited by `2.2.0`. See [diagram](examples/diagram.json) and [native-c4](examples/native-c4.json).

1. Set `type: "diagram"` with `id`, `title`, `reason` and a `diagram` object.
2. The `diagram` has `kind`, `source`, `description`, `steps`, `nodeChanges`, `edgeChanges` and optional `initialFocus`.
3. Set `kind` to the type of the source. Pele detects the type; a mismatch fails with `invalid-diagram`. `swimlane` stays `swimlane`; all five C4 headers use `c4`; all four railroad notations use `railroad`.
4. Match capability to kind:
   - Graph types accept node and connection changes and initial focus on exact parsed identities.
   - `kanban` and `railroad` accept node targets only.
   - `pie`, `gantt`, `timeline`, `journey`, `xychart`, `quadrantChart`, `packet`, `radar`, `treemap`, `info`, `venn` and `ishikawa` are reader-only: use empty change arrays and no `initialFocus`, or validation returns `invalid-data` at the field.
5. A missing or duplicated target in the rendered diagram returns `invalid-target`.

Limits: target ids are nonblank and at most 2048 UTF-8 bytes; labels at most 2048 bytes; occurrence 0 to 127; steps 1 to 64; at most 64 node changes and 128 edge changes.

Native C4: in a C4 section, a level `diagram`, `before` or `after` may use `kind: "c4"`. The header must match the level: `C4Context` at `c1`, `C4Container` at `c2`, `C4Component` at `c3`. `C4Dynamic` and `C4Deployment` are allowed only in general diagram sections or standalone. Targets are shape aliases; relations are `from` to `to` with their label.

## Exact addresses and pins

An architecture address is **section ID + level ID + pane role + FocusTarget**. Pane roles are `single`, `before`, `after`; the selected pane must exist. A FocusTarget is `{ kind: "node", node }` or `{ kind: "edge", edge: { from, to, label, occurrence } }`. Match the exact sanitized node ID or emitted edge label, including historical wrapping. Occurrence is zero-based in emitted order among equal from/to/label triples. Equal endpoints or IDs across levels/panes are not interchangeable. Empty edge labels are valid; labels allow 2 KiB and occurrences are integers 0–127.

Pins are optional: `{ section, architecture, level, pane, target }`, up to sixteen. Each story stop has at most one pin; architecture names a different existing C4 section, level and present pane. Relationship errors fail validation; a target absent from the sanitized pane fails mounting. Pins navigate its brief; they do not discover architecture or make reference text executable.

## Eighteen lenses

### TraceDiff

In walkthroughs with an animated overview, both traces appear directly on stage if the stop has no authored visual or architecture map. On narrow screens paired flowcharts run top down so both outcomes stay readable. Full view offers zoom, routing and export. The diagram source stays verbatim. Keep the primary inspection link in the document for navigation; the player omits the redundant button.

`trace-diff` supplies `id`, `title`, `reason`, `before` and `after`. Both diagrams use the same kind, flowchart or sequence. Each supplies source, description, 1–64 steps, nodeChanges, edgeChanges and optional initialFocus. Markers are explicit, not a computed diff. Node changes allow at most 64 entries and edge changes 128; duplicates and unresolved targets fail. Initial focus is a persistent non-dimming pin, separate from pointer or keyboard focus. The before/after route map retains each pane's viewport and complete source.

### Trace

A Trace section has `id`, `type: "trace"`, `title`, `reason`, `diagram` and `paths`.
Its diagram has `kind`, `source` and `description`. Each path has `id`, `label`, `steps`,
`outcome` (`ok` or `reject`) and `outcomeDescription`, plus optional `notReached` on reject paths.
Each step has `title`, `narration` and `node`; every step after the first also has an exact
`incoming: { from, to, label, occurrence }` connecting the previous node to the current node.
The first step omits `incoming`. Sequence nodes are actor IDs and incoming edges are emitted messages.

- Paths per Trace section: 1–12; path IDs are unique within their section and follow the section-ID syntax.
- Steps per path: 1–64; repeated visits and exact repeated connections are allowed.
- Path labels and step titles: nonblank, at most 512 UTF-8 bytes each.
- Step narration and outcome description: nonblank, at most 2 KiB each.
- Not-reached lists: at most 64 nodes and 128 exact edges, with no duplicates or targets traversed by that path.
  Empty lists are valid; an untraversed parallel edge between visited nodes can be explicitly not reached.

Choose a path button, then a step in its ordered rail. Selection is manual, with no automatic playback.
Changing paths starts at its first step without resetting pan/zoom. The active instruction shows
`Step n / total`, title and narration. Only its final step shows the authored outcome explanation,
labelled `OK outcome` or `Reject outcome`; these are not execution results.
Only authored not-reached targets gain marks at the final reject step. No downstream execution is inferred.
All paths and targets must validate before any rich page mounts, including paths not initially selected.

Trace uses the shared Fit, 1:1, Zoom in/out and Full view controls, pointer drag, modified wheel zoom,
and keyboard `+`, `-`, `0`, `f` and arrow keys. Native Tab, Enter and Space operate path and rail buttons.
On a focused rail button, arrow keys select the previous or next step, and Home and End the first or last.
Hover and keyboard focus retain exact selected marks while dimming unrelated geometry.
Section navigation, themes and Full view retain each section's independent path, step and viewport;
a fresh mount starts at the first path and step. Presentation follows the shared Base16 theme; visual review remains pending.

### CodeLens

CodeLens B has `id`, `type: "code-lens"`, `title`, `reason`, `entries`, `coverage` and optional `initialHunk`.
Optional `maxLines` caps the visible diff rows; longer hunks scroll inside the diff. Omission uses 30 rows.
Each entry has `id`, `title`, `file`, `hunk`, `oldStart`, `newStart`, `why` and optional `references`.
Hunk IDs are unique per section and match `^[a-z][a-z0-9-]{0,63}$`.
A supplied `initialHunk` must name an entry; omission selects the first entry.
File identifiers group by exact equality in first-occurrence order, with no source access or path normalization.
**Cited references** accepts identifiers and explicit links, not proof or passing-test claims. For each destination put one complete URL in its own entry. Omit an address over 256 UTF-8 bytes rather than truncating it. The renderer does not fetch or verify it.

Before sharing, check the path and both line numbers in the reviewed diff. Copy the HTTPS **Files changed** link for each intended range, including a narrower Spotlight selection. For example, for `src/admission.ts` after lines 51–54, supply:

```json
"references": [
  "https://github.com/example/admission/pull/7/files#diff-43981a4c5fc11565622fe6b82e202f9c9a48a67dbdeae9ab67b8a0db4dd3ec84R51-R54",
  "https://github.com/example/admission/blob/0123456789abcdef0123456789abcdef01234567/src/admission.ts"
]
```

The digest is the lowercase SHA-256 of the exact UTF-8 file path. Use `R51` for one after line or `L40-L41` for a deletion on the before side. Mixed excerpts use the after lines. These are file coordinates derived from `oldStart`, `newStart` and the diff markers, not displayed diff row numbers. Check renames carefully. The first matching GitHub PR link wins. A PR can move, so also supply an immutable `/blob/<full revision>/<path>` URL when known. With no exact PR match the range opens that matching pinned file, otherwise the local walkthrough excerpt.

For top-level **Exact references**, supply full HTTPS URLs without credentials for tickets, PRs, full revisions and files. Use a separate labelled row per destination. No project or host is inferred from a name, path, key or hash.
Absent and empty reference lists both show `No cited references supplied`.

| CodeLens boundary                     | Inclusive maximum or required range              |
| ------------------------------------- | ------------------------------------------------ |
| Entries per section                   | 1–32                                             |
| Hunk title and file identifier        | Nonblank, at most 512 UTF-8 bytes each           |
| Rationale `why`                       | Nonblank, at most 2 KiB                          |
| Hunk string                           | Nonempty, at most 8 KiB and 256 rows             |
| References per hunk                   | 0–32; each nonblank, at most 256 bytes           |
| Omitted categories                    | 0–32; labels unique, nonblank, at most 256 bytes |
| Coverage total and each omitted count | Integer, 1–4096                                  |
| Old/new starts                        | Integer, 0–1,000,000                             |
| `maxLines`                            | Integer, 5–256; default 30                       |
| Last emitted line number              | At most 1,000,000 on each side                   |

Each hunk row begins with space (context), `+` (addition) or `-` (removal).
CRLF, CR and LF separate rows. The first marker is stripped; the body remains literal, preserving whitespace.
Marker-only rows are valid; unprefixed empty rows, empty trailing rows and context-only hunks are invalid.
Context advances both gutters; additions advance only new; removals advance only old.
Zero is allowed only on an unconsumed side for pure additions/deletions, never displayed as a line number.
No file headers, `@@` headers, patch parsing or code execution is provided.

Coverage is `{ total, omitted: [{ label, count }] }`, counting changed hunks in the author's declared scope.
`total` must equal `entries.length` plus the sum of omitted counts; no inferred remainder is added.
The ledger always shows `Showing N of T changed hunks`, the omitted count (including zero) and every category.
`Curated snippets, not complete source or test evidence` remains visible. Arithmetic validation does not verify completeness.
Every entry and relationship validates before any rich section mounts, including unselected hunks and mixed diagrams.

### WhatBreaks

WhatBreaks C has `id`, `type: "what-breaks"`, `title`, `reason`, `diagram`, `faults` and optional `initialFault`.
Its diagram has `kind: "flowchart"`, `source` and `description`; sequence faults are not supported.
Each fault has `id`, `node`, `title`, `severity`, `breaks`, `becomes` and `brokenRule`, plus optional `invariant` and `corpus`.
Fault IDs are unique per section and match `^[a-z][a-z0-9-]{0,63}$`.
Each fault names a distinct node matching `^[A-Za-z0-9_-]{1,64}$` in its sanitized diagram.
A supplied `initialFault` must name a fault; omission selects the first fault.
Every record, selection reference and target validates before any rich section mounts, including unselected faults.

| WhatBreaks boundary                                                  | Inclusive maximum or required range          |
| -------------------------------------------------------------------- | -------------------------------------------- |
| Faults per section                                                   | 1–32                                         |
| Fault title                                                          | Nonblank, at most 512 UTF-8 bytes            |
| Each consequence `breaks`, response delta `becomes` and `brokenRule` | Nonblank, at most 2 KiB                      |
| Each supplied `invariant` and `corpus`                               | Nonblank, at most 256 bytes                  |
| Diagram source                                                       | Nonblank, at most 8 KiB and 256 source lines |
| Diagram description                                                  | Nonblank, at most 2 KiB                      |

Severity is authored: `high` displays **High**, `med` displays **Watch**, and `low` displays **Low**.
The argument pairs the consequence and response delta with **The broken rule** beside them, above the flowchart.
Optional identifiers appear literally under **Cited invariant** and **Cited case**, never as links or verified test results.
Missing identifiers show `No invariant reference supplied` or `No case reference supplied`; blank supplied identifiers are invalid.
`Authored counterfactual — not executed fault injection or test results` stays visible.
No graph transformation, source access, response execution or consequence inference occurs.

### Lifecycle

Lifecycle B has `id`, `type: "lifecycle"`, `title`, `reason`, `states` and optional `readLabel`.
Each ordered state has `id`, `label`, `happened`, `readReturns`, optional `t` and optional `inWindow`.
State IDs are unique within their section and match `^[a-z][a-z0-9-]{0,63}$`; separate sections may reuse them.
The first supplied state starts selected. Array order is authoritative; timing hints never sort or schedule states.
Every state and relationship validates before any rich page mounts, including unselected states.

| Lifecycle boundary                                 | Inclusive maximum or required range |
| -------------------------------------------------- | ----------------------------------- |
| States per section                                 | 1–64                                |
| State label and supplied read label                | Nonblank, at most 512 UTF-8 bytes   |
| Each completed-effect `happened` and `readReturns` | Nonblank, at most 2 KiB             |
| Supplied display-only timing hint `t`              | Nonblank, at most 64 bytes          |

`readLabel` defaults to **A concurrent read right now returns** when omitted; blank supplied labels or hints are invalid.
`happened` states completed effects; `readReturns` separately states the concurrent-read result, including authored uncertainty.
A completed projection write does not guarantee every replica can read it.
**Authored completed effects and read results — not live responses or execution results** and
**Illustrative timings — not observed runtime measurements** stay visible, even without timing hints.

Only `inWindow: true` means inside; omitted and `false` mean outside.
A declared window forms one contiguous block followed by at least one outside state; it cannot reopen or end at the final state.
The range names its first and last inside states and the next outside state where it closes.
No true flags shows **No consistency window declared**, not an invented zero-duration window.
Outside-window membership never implies projection completion or a successful read.
The ledger retains all states, read results and explicit window statuses beside a text indication of the selected row.
Selected detail shows position/count, optional timing, window status, **What has happened** and the named read result.

### C4

C4 B has `id`, `type: "c4"`, `title`, `reason`, `mode`, `levels` and optional `initialLevel`.
Each level has `id`, `title`, `altitude` (`c1`, `c2`, `c3`), required `drills`, and mode-specific diagrams.
In `single`, every level supplies `diagram` and omits `before`/`after`.
In `diff`, every level omits `diagram` and supplies at least one of `before`/`after`; paired kinds must match.
Every diagram reuses the foundation's `DiagramData`, including narration, markers and optional initial pin.
Within each pane, repeat node IDs in `nodeChanges` or repeat exact edge targets in `edgeChanges` return `invalid-data` at the repeated entry. The same target can appear in different panes.
Missing panes say **No prior diagram supplied** or **No resulting diagram supplied**, without invented wholesale changes.
Empty markers say **No change markers supplied**, not verified no-change.
**Authored architecture and change markers — not an inferred diff or verified source model** stays visible.

| C4 boundary        | Inclusive maximum or required range                                         |
| ------------------ | --------------------------------------------------------------------------- |
| Levels per section | 1–16                                                                        |
| Drills per level   | 0–32                                                                        |
| Level title        | Nonblank, at most 512 UTF-8 bytes                                           |
| Each diagram       | Unchanged foundation source, narration, steps, marker and exact-edge bounds |

Level IDs and references match `^[a-z][a-z0-9-]{0,63}$`; IDs are unique within a section.
The first level is the only C1 root. A C1 drill targets C2; a C2 drill targets C3; C3 has no drills.
Every nonroot level has exactly one parent, though several drills from that parent may name the same child.
All levels must be reachable; missing children, cycles, self/root/skipped-altitude drills and duplicate pane/node drills are invalid.
A drill is `{ pane: "single" | "before" | "after", node, level }`, naming a present pane, exact node/sequence actor and child level.
Subgraph frames and sequence blocks are not drill targets. Omitted `initialLevel` selects the root; supplied values must exist.
All levels, diagrams, markers, pins and drills prepare before any rich page mounts, including hidden panes and unselected levels.

Stable architecture addresses name **section ID + level ID + pane role + FocusTarget**.
A node target names its exact ID; an edge names `{ from, to, label, occurrence }` with the exact emitted label and zero-based occurrence.
Equal IDs or endpoint pairs never imply a shared target across levels, panes or repeated edges.
These bindings are exercised by markers, pins and drills. Impact provides internal bound inspection,
not a new hash grammar or public selection API. Earlier C4 envelopes remain unchanged.

### EventModel

EventModel A has `id`, `type: "event-model"`, `title`, `reason`, `flows`, `scenarios` and optional `initialFlow`.
Each flow has `id`, `title`, a lightweight `diagram: { kind: "flowchart", source, description }` and `blocks`.
Each block has `node`, `title`, `role: "trigger" | "command" | "event" | "view"` and optional `coverage`.
Each coverage has required `scenarioIds` and `requirements`, plus optional `title`, `architecture`, `seams` and `cases`.
Each catalogue scenario has `id`, optional `name` and optional literal `body`; each requirement has `id` and optional `text`.

Flow IDs use the section-ID syntax and are unique within their section; block nodes are unique within each flow.
`initialFlow` names a supplied flow; omission selects the first. Every declared block resolves to its own sanitized node before mount.
All flows prepare atomically, including unselected flows and blocks without coverage. Only flowcharts are accepted here.
Role declarations neither generate relationships nor infer execution; undeclared nodes retain ordinary inspection with no supplied role.

| EventModel boundary                                        | Inclusive maximum or required range   |
| ---------------------------------------------------------- | ------------------------------------- |
| Flows per section / blocks per flow                        | 1–16 / 1–64                           |
| Scenario catalogue / scenario references per coverage      | 0–128 / 0–32                          |
| Requirements / each architecture, seam or case list        | 0–32                                  |
| Flow/block title, supplied coverage title or scenario name | Nonblank, at most 512 UTF-8 bytes     |
| Scenario/requirement ID or reference identifier            | Nonblank, at most 256 bytes           |
| Supplied requirement text                                  | Nonblank, at most 2 KiB               |
| Supplied scenario body                                     | Nonblank, at most 8 KiB and 256 lines |
| Diagram source / description                               | Unchanged 8 KiB, 256 lines / 2 KiB    |

Scenario IDs are unique within their section and resolve there by exact equality, in each coverage record's cited order.
Duplicate scenario references, requirement IDs or identifiers within one reference category are invalid.
Shared scenarios across blocks/flows and equal identifiers in different reference categories remain valid.
Unused catalogue scenarios do not create inferred coverage. Scenario bodies preserve literal whitespace; no grammar is parsed or executed.
Missing bodies show **No scenario body supplied**; missing requirement text shows **No requirement text supplied**.
Absent coverage says **No coverage supplied for this block**; empty coverage shows zero counts and explicit empty-category notices.
Empty scenarios/requirements say **No scenarios supplied** / **No requirements supplied**.
Absent or empty reference lists say **No architecture references supplied**, **No interface references supplied** or **No case references supplied**.
References remain literal under **Cited architecture**, **Referenced interfaces** and **Cited cases**, even when URL-like or unresolved.
**Authored coverage references — not executed scenarios or passing tests** remains visible below the flow.

### Contracts

Contracts C has `id`, `type: "contracts"`, `title`, `reason`, `contracts` and optional `initialContract`.
Each interface has required `id`, `title`, `spec` and optional `kind`, `summary`, `provenance`.
Contract IDs are nonblank inert strings, unique by exact equality within each section, not a mandatory document-family grammar.
`initialContract` names one local contract exactly; omission selects the first. Unknown choices are invalid, never silently defaulted.
Supplied order controls the selector order. Different sections may reuse IDs and provenance without sharing identity or state.
Every record validates before mount, including unselected bodies; mixed diagram preparation stays atomic.

| Contracts boundary                                                        | Inclusive maximum or required range                        |
| ------------------------------------------------------------------------- | ---------------------------------------------------------- |
| Contracts per section                                                     | 1–32                                                       |
| Contract ID, supplied initial choice, kind and each provenance identifier | Nonblank, at most 256 UTF-8 bytes                          |
| Interface title                                                           | Nonblank, at most 512 bytes                                |
| Supplied summary                                                          | Nonblank, at most 2 KiB                                    |
| Supplied provenance list                                                  | 0–32 identifiers; no exact duplicates within one contract  |
| Required `spec` body                                                      | Nonblank, at most 8 KiB and 256 CRLF/CR/LF-separated lines |

`kind` retains authored spelling and case. Only allowlisted aliases select cosmetic syntax highlighting; no kind executes or validates the source.
Omitted kind/summary show **No interface kind supplied** and **No interface summary supplied**.
**Supplied provenance** retains supplied order; absent and empty lists show **No provenance supplied**.
Blank supplied metadata is invalid. URL-like identifiers stay plain text, not links or source lookups.
**What this interface does** explains the connection but never replaces, trims or rewrites `spec`.
**Exact source body** is complete literal text, optionally highlighted through safe syntax spans, without execution or grammar validation.
Leading/trailing whitespace, tabs, blank lines and mixed line endings remain supplied characters, not an upstream-file encoding guarantee.
**Supplied interface source — not fetched, executed or verified against a repository** stays visible in every state.
Displaying source implies no compatibility verdict, source freshness, passing test or mandatory contracts document family.

### Corpus

Corpus D has `id`, `type: "corpus"`, `title`, `reason`, `entries` and optional `initialCase`.
Each case requires `id`, `title`, `provenance`, `dependency`, `normalise`, `input` and `expected`; `maps` is optional.
Case IDs are nonblank inert strings, unique by exact equality within each section; no corpus document family is mandatory.
`initialCase` must name a local case exactly. Omission selects the first entry; an unknown choice is invalid.
Supplied order controls choices. Equal IDs across sections and shared scenario references do not share state.
All cases validate before mount, including unselected ones, and mixed diagram preparation remains atomic.

| Corpus boundary                                              | Inclusive maximum or required range                |
| ------------------------------------------------------------ | -------------------------------------------------- |
| Cases per section                                            | 1–32                                               |
| Case ID, supplied initial choice and each scenario reference | Nonblank, at most 256 UTF-8 bytes                  |
| Case title and supplied dependency pin                       | Nonblank, at most 512 bytes                        |
| Provenance and normalization policy                          | Nonblank, at most 2 KiB each                       |
| Scenario references per case                                 | 0–32; no exact duplicates within one case          |
| Each required input/expected string                          | 0–8 KiB and at most 256 CRLF/CR/LF-separated lines |

**Supplied provenance**, **Supplied dependency pin** and **Declared normalization** are authored text, not verified evidence.
The renderer never applies `normalise`, resolves a pin, captures, replays, executes or compares a case.
**Cited scenarios** preserves `maps` spelling/order as inert text; absent and empty lists show **No scenario references supplied**.
Unresolved and URL-like references remain plain text, not links or cross-lens targets.
**Input** and **Expected** preserve complete decoded strings, whitespace, tabs, blank lines and mixed line endings without formatting or truncation.
Local syntax colouring makes a best-effort guess limited to JSON, YAML and HTML. It uses safe text spans, never HTML insertion, syntax validation, execution or a request. Other text and tokenizer failures retain the exact plain-text fallback.
This is not an original-file encoding or binary-byte guarantee. Expected text is an authored expectation, never actual output or a passing replay.
Zero-length strings show **Empty input (0 UTF-8 bytes)** or **Empty expected (0 UTF-8 bytes)** beside their empty regions.
Whitespace-only strings remain text; missing fields are invalid. No filenames or fixture roles are inferred from the text.
**Supplied case material — not captured, replayed or verified by this renderer** stays visible in every state.

### Impact

Impact B has `id`, `type: "impact"`, `title`, `reason`, `architecture` and `hits`.
Each hit has `id`, `title`, `ring: "changed" | "downstream"`, `level`, `pane`, `target` and optional `parent`, `why`.
`architecture` names an existing C4 section; level, present pane and node/exact-edge targets must resolve there, without fallback.
Hit IDs and architecture/level/parent references match `^[a-z][a-z0-9-]{0,63}$`. Hit IDs are unique locally.
Parents form an acyclic forest; forward references and repeated target addresses are valid. Roots and siblings retain supplied order in depth-first display.
The table shows **Node**, **Relation** and **Altitude**, complete parent ancestry and every exact address.
`changed` means **Directly changed**; `downstream` means **Downstream**, independently of parentage and C4 marker status.
Missing `why` shows **No rationale supplied**; supplied blank rationale is invalid.
**Authored impact dependencies — not discovered propagation or a risk score** stays visible.

| Impact boundary                               | Inclusive maximum or required range         |
| --------------------------------------------- | ------------------------------------------- |
| Hits per section / maximum parent-chain depth | 1–64 / 64                                   |
| Hit title                                     | Nonblank, at most 512 UTF-8 bytes           |
| Supplied rationale                            | Nonblank, at most 2 KiB                     |
| Exact-edge label / occurrence                 | At most 2 KiB (empty valid) / integer 0–127 |

All relationships validate without the engine. Mount prepares every bound diagram and resolves every target before `createRoot`.
Invalid forest/section/level/pane relationships return `invalid-data`; missing rendered targets return mount-only `invalid-target`.
Identity resolution does not verify dependencies, source freshness or risk. Earlier exact envelopes remain unchanged.

### Telemetry

Telemetry C has `id`, `type: "telemetry"`, `title`, `reason`, `architecture`, `operationalChange` and `entries`.
Each entry requires `id`, `signal: "metric" | "span" | "log"`, `name`, `status: "added" | "changed" | "removed"`,
`level`, `pane: "single" | "before" | "after"` and `node`; `kind`, `powers` and `affects` are optional.
Entry IDs are unique locally; architecture, level and entry IDs match `^[a-z][a-z0-9-]{0,63}$`.
Node IDs retain `^[A-Za-z0-9_-]{1,64}$`. Equal names or emitters with different IDs remain distinct records.
`architecture` must name an existing C4 section; every level, present pane and exact sanitized node/sequence actor resolves there.
No edge, approximate label, absent-pane fallback or inferred emitter is accepted, even for Removed signals.
All relationships validate without the engine; mount resolves every emitter before `createRoot`, including hidden/unselected panes.
Missing rendered emitters return mount-only `invalid-target` at the entry's `/node`; bad relationships return `invalid-data`.

| Telemetry boundary                                   | Inclusive maximum or required range |
| ---------------------------------------------------- | ----------------------------------- |
| Entries per section                                  | 1–64                                |
| Signal name                                          | Nonblank, at most 512 UTF-8 bytes   |
| Operational change and each supplied use/consequence | Nonblank, at most 2 KiB each        |
| Bound C4 diagrams and global envelope                | Unchanged limits                    |

Groups appear **Metric**, **Span**, **Log field**, omitting empty groups and retaining relative input order within each.
Every entry shows its name, ID, type, Added/Changed/Removed status and complete bound address with derived altitude/ancestry.
Only metrics permit `kind: "counter" | "histogram" | "gauge" | "summary"`; omission shows **No metric kind supplied**.
Spans/log fields omit that notice. Optional `powers` appears under **Operational use**, or **No operational use supplied**.
Optional `affects` appears under **Dashboard or alert consequence**, or **No dashboard or alert consequence supplied**.
Blank supplied values are invalid; missing content never implies no impact, a healthy deployment or verified alert wiring.
Required **Operational change** prose sits beside the signal groups and stacks below on narrow screens.
**Authored signal definitions — no live measurements or telemetry collection** remains visible.
No live values, measurements, queries, execution, emission, uploads, requests, storage or analytics are added.

### Tradeoffs

Tradeoffs A has `id`, `type: "tradeoffs"`, `title`, `reason`, `architecture`, `decisions` and optional `initialDecision`.
Each decision requires `id`, `question`, `source`, `seam`, `level`, `pane`, exact `target`, `options` and `tradeoff`; `references` is optional.
Each option requires `label`, `verdict: "chosen" | "rejected"` and `why`. Exactly one option is chosen; supplied order is never ranked or sorted.
Decision IDs are unique locally; decision/architecture/level/initial IDs match `^[a-z][a-z0-9-]{0,63}$`.
`initialDecision` must name a decision; omission selects the first. Equal IDs across sections never share state.
Every decision binds to an existing C4 level and present single/before/after pane, with an exact node or edge FocusTarget.
All relationships validate before mount; all hidden/unselected targets resolve against prepared sanitized maps before `createRoot`.
Invalid relationships return `invalid-data`; missing targets return mount-only `invalid-target` at the decision's `/target/node` or `/target/edge`.
Earlier exact envelopes, schemas and fixtures remain unchanged.

| Tradeoffs boundary                           | Inclusive maximum or required range         |
| -------------------------------------------- | ------------------------------------------- |
| Decisions per section / options per decision | 1–32 / 1–16                                 |
| Question, seam and option label              | Nonblank, at most 512 UTF-8 bytes each      |
| Source and each reference identifier         | Nonblank, at most 256 bytes                 |
| Each option rationale and accepted cost      | Nonblank, at most 2 KiB each                |
| Optional references per decision             | 0–32; no exact duplicates within a decision |
| Exact-edge label / occurrence                | At most 2 KiB (empty valid) / integer 0–127 |

**Decision source** and **References** remain inert identifiers, even when URL-like; nothing is fetched or independently verified.
Each textual Chosen/Rejected option shows **Why chosen** or **Why not**. Required `tradeoff` appears as **The trade-off** in a separate warm-toned callout.
A chosen-only decision says **No rejected alternatives supplied**, not that alternatives do not exist.
Absent/empty references say **No cited references supplied**; blank supplied fields are invalid.
**Authored decision arguments — not independently verified alternatives or references** stays visible.
**Affected connection** shows the supplied `seam` label and a complete address derived from bound C4, including altitude and ancestry.
Local decision selection, Back and Next never drive architecture, change hash/history, open a modal or automatically scroll/focus.
Only **Inspect affected connection** lends the same production C4 through the existing inspection owner.

### DataFlow

DataFlow C has `id`, `type: "data-flow"`, `title`, `reason`, `architecture` and `crossings`.
Each crossing requires `id`, `level`, `pane`, exact `edge`, `data`, `classification`, `control`; `note` is optional.
`architecture` names an existing C4 section, even later in the page. Each level and present single/before/after pane must exist there.
`edge` reuses `{ from, to, label, occurrence }`; endpoints, exact emitted label and zero-based occurrence must all resolve.
Node-only targets, endpoint-only matching, absent-pane fallback and independently authored graphs are not accepted.
Crossing IDs are unique locally; crossing/architecture/level IDs match `^[a-z][a-z0-9-]{0,63}$`.
Repeated addresses and equal local IDs across sections remain separate authored records, not shared state.
All relationships validate first; every crossing resolves against prepared sanitized C4 maps before `createRoot`, including hidden panes.
Invalid identity/section/level/pane relationships return `invalid-data`; unresolved edges return mount-only `invalid-target` at `/sections/<index>/crossings/<index>/edge`.

| DataFlow boundary              | Inclusive maximum or required range         |
| ------------------------------ | ------------------------------------------- |
| Crossings per section          | 1–64                                        |
| Carried data and named control | Nonblank, at most 512 UTF-8 bytes each      |
| Supplied crossing note         | Nonblank, at most 2 KiB                     |
| Exact-edge label / occurrence  | At most 2 KiB (empty valid) / integer 0–127 |

The ordered notes show **Untrusted**, **Token**, **PII**, **Internal**, retaining input order within each class.
Each note preserves its ID, **From**, **To**, **Carried data**, **Named control**, note and complete C4 address/ancestry.
Omitted notes say **No crossing note supplied**; supplied blank notes are invalid.
**PII: personally identifiable information** and **Authored data classifications and controls — not verified security enforcement** remain visible.
The **Control** margin explains that neither classification nor a named control proves enforcement.
Classification is authored, not sensitive-data detection, a security verdict, risk score or exhaustive crossing inventory.
Control/data/note text, including URL-like and markup text, stays inert; nothing is executed, fetched or checked for enforcement.
Reading, hovering or focusing notes never drives C4; only **Inspect bound C4 edge** opens the existing same-reader inspection.

### Tour

The stable contract includes `tour` with `id`, `title`, `reason` and `chapters`.
Each chapter requires a local `id`, nonblank `title`, rationale `body` and `target`; `hint` is optional nonblank text.
IDs and targets match `^[a-z][a-z0-9-]{0,63}$`. Chapter IDs are unique within each Tour, not across Tours.
A target names a story stop, including later stops and repeated targets.
Reserved/missing IDs, self-targets and other Tours are invalid; duplicate IDs fail at the later chapter `/id`, bad targets at `/target`.
There are 1–32 chapters per Tour; title/hint allow 512 UTF-8 bytes each, body 2 KiB. Bounds are inclusive.
The sixteen-section and 256 KiB envelope limits apply. Every target prepares before rich mount, not just chapter one.
No authored selector, selection key, HTML, callback, targetless chapter, initial chapter or auto-start flag exists.
All narration stays literal, including markup and URL-like prose. Omitted hints render no empty chip.

**Start** alone opens chapter one; mount, navigation and hashes never start or advance it.
The Tour is not modal. A fixed bottom dock shows **Back**, `n / total · chapter title` with a progress bar, **Next** and **Exit**.
Each chapter collapses the other cards, opens its target card and scrolls to it. A chapter note with the title, optional hint and complete narration sits at the top of that card.
Back is disabled on the first chapter. On the last chapter Next becomes **Finish**, which exits like Exit; nothing declares review completion.
**Manual authored walkthrough — not execution, verification or review approval** remains visible on the launcher.
Readers stay mounted in parking or inspection; briefs remain the only card content. Selections, source disclosures, internal text scroll and viewer viewports survive inspection return.
Tour does not choose target-reader selections. Contracts/Corpus explicit selection changes retain their original current-body reset rules.

Open detail inspection before using its Impact/Telemetry/Tradeoffs/DataFlow architecture action. Bound C4 temporarily replaces detail in that same surface; Return restores detail. Closing detail restores the same chapter and story launcher.
Nested **Full view** closes first with Close/Escape, restoring the prior inline viewport while retaining the selected level, parent context and launcher focus.
Escape dismisses nested Full view first, then companion architecture, then detail inspection, and only then the Tour. Comparison stays inside inspection.
Left Arrow and Page Up go Back; Right Arrow and Page Down go Next, or Finish on the last chapter.
They act only while focus is on the page, a button, a link or a summary, so fields, selects,
scrollable panes and the diagram canvas keep their own keys. Exit hides the dock and returns focus to the Start launcher.
No local Tour action writes history, requests, storage, analytics or completion state. Unmount clears owned session/resources.

#### Guided chapter highlight (2.3.0)

In schema `2.3.0`, a guided chapter can point at one part of a General diagram section. The guided note also shows the chapter `hint` under its title, in every version that has a hint.

- `highlight` is `{ "kind": "node", "node": id }`, `{ "kind": "edge", "edge": { from, to, label, occurrence } }` or `{ "kind": "row", "node": entityId, "attribute": name }`. A row target works only in an `er` diagram.
- The chapter needs `open: true`, its `target` must be a `diagram` section, and it can't also have `select`. Otherwise validation fails with `invalid-data` at `/sections/i/chapters/j/highlight`.
- Mount fails with `invalid-target` at the same path when the diagram doesn't draw that node, connection or row, or draws the attribute more than once in that entity.
- While the chapter is active, the reader pans and zooms to the part, outlines it and dims the rest of the drawing to 45% opacity. Leaving the chapter or the tour removes both.
- The plain Tour ignores `highlight`. See the [complete highlight walkthrough](examples/v2.3.0.json).

### Chart kinds in every section (2.4.0)

In schema `2.4.0`, the sections that point at chart parts accept every chart kind that draws those parts. Earlier schemas keep their narrower lists.

| Section | Points at | Kinds in 2.4.0 | Earlier |
| --- | --- | --- | --- |
| `trace`, `trace-diff` | nodes and connections | every graph kind | `flowchart`, `sequence` |
| `rollout` `map` | connections | every graph kind, set with the new optional `map.kind` (default `flowchart`) | `flowchart` only, no `kind` field |
| `what-breaks`, `event-model` flows, `c4` levels | nodes | every graph kind, plus `kanban` and `railroad` | `flowchart` (`c4` levels: `flowchart`, `sequence`, `c4`) |

- The graph kinds are `flowchart`, `sequence`, `class`, `state`, `er`, `gitGraph`, `mindmap`, `requirement`, `c4`, `sankey`, `block`, `architecture`, `agentflow`, `usecase`, `treeView`, `cynefin`, `wardley`, `swimlane` and `eventmodeling`. The schema names them `graphDiagramKind`; with `kanban` and `railroad` they form `targetDiagramKind`.
- Chart-only kinds (`pie`, `gantt`, `timeline` and the like) have no parts to point at, so they stay in the General diagram section.
- A `c4` level drawn as `kanban` or `railroad` takes no `edgeChanges` and no connection `initialFocus`, the same rule as the General diagram section. Validation fails with `invalid-data` at the field.
- Targets resolve against the drawn chart exactly as before: a missing node or connection fails the mount with `invalid-target`.
- See the [complete chart-kinds walkthrough](examples/v2.4.0.json).

### Recovery

The stable contract includes diagram-free `recovery`. All eighteen lenses share the sixteen-section cap, optional pins and CodeLens maxLines. Undeclared versions return `unsupported-version`; unknown string lenses return `unsupported-lens`. Missing or non-string discriminators return `invalid-data`. No implicit migration is provided.

Every Recovery object rejects unknown fields. All fields below are required unless marked optional:

| Record      | Fields                                                                                                                   |
| ----------- | ------------------------------------------------------------------------------------------------------------------------ |
| Section     | `id`, `type: "recovery"`, `title`, `reason`, `operations`; optional `initialOperation`                                   |
| Operation   | `id`, `title`, `intent`, `identity`, `points`                                                                            |
| Point       | `id`, `title`, `attempt`, `observation`, `known`, `unknown`, `retained`, `alternatives`, `prohibited`; optional `budget` |
| Alternative | `id`, `action`, `when`, `owner`, `outcome`, `result`                                                                     |

Local IDs and `initialOperation` match `^[a-z][a-z0-9-]{0,63}$`. Operation IDs are unique within their section, point IDs within their operation and alternative IDs within their point. Equal IDs under different owners or sections are independent. Repeated prose is valid. `initialOperation` names an operation in that section; omission selects the first. Local IDs are relationship keys, not DOM IDs, selectors, links or reference targets.

| Recovery boundary                                                                | Inclusive range or maximum                         |
| -------------------------------------------------------------------------------- | -------------------------------------------------- |
| Operations per section                                                           | 1–16                                               |
| Points per operation                                                             | 1–32                                               |
| Alternatives per point                                                           | 1–16                                               |
| Each `known`, `unknown`, `retained`, `prohibited` list                           | 0–32                                               |
| Operation/point title, action and owner                                          | Nonblank, at most 512 UTF-8 bytes each             |
| Intent, identity, attempt, each list item, supplied budget, condition and result | Nonblank, at most 2048 UTF-8 bytes each            |
| Global input / sections                                                          | 256 KiB / 1–16; maxima need not fit simultaneously |

`observation` is exactly `unknown`, `confirmed-success`, `confirmed-failure` or `not-attempted`. It describes supplied knowledge about the attempt, not the outcome of an alternative. A lost Complete response can remain `unknown`; the renderer never converts uncertainty into failure.

`intent` describes logical work; `attempt` describes an attempt or interruption within that work. `identity` describes what stays pinned, not verified uniqueness, provider idempotency or an external effect. `known` and `unknown` state the evidence boundary. `retained` names authored durable intent, identities, uploads or carried state; storage is not inspected.

`budget` is literal prose, for example **2 of 5 attempts used; original deadline retained**. No arithmetic, deadlines or policy are inferred. Omission shows **No retry budget supplied**; a supplied blank budget is invalid. Each empty list shows **None supplied**. Empty evidence does not prove absence, and empty prohibited effects do not imply permission.

`alternatives` are a semantic list of conditional authored possibilities, never recommendations or executable controls. Each shows its ID, action, condition `when`, accountable `owner`, `outcome` and `result` together. Outcomes are exactly:

- `continue`: result names the resumed work, not a link for the renderer to follow.
- `complete`: authored completion of the named work, not a verified execution result.
- `refuse`: refusal of the named action, not an inferred wider business failure.
- `skip`: skips only the named action without changing the wider business outcome.
- `park`: remains unresolved; the owner and result name who can act and what is pending. Name a manual-recovery park explicitly when applicable.

All new text is literal, including Markdown-like links, markup, closing-script strings and cited contract/scenario names. No RichText evaluation, fetched reference, cross-lens resolution or coverage claim applies. **Authored recovery model — not live status or an execution result** stays visible.

Operation tabs use native buttons in supplied order, labelled by ID and title with `aria-pressed`. Tab focuses without selecting; Enter, Space or a click changes only this card's operation. All its points remain in supplied order below intent and pinned identity. Evidence sits beside details at wide widths and stacks in reading order in narrow/comparison panes; nothing is truncated. Collapse/reopen, navigation, scheme changes, existing Compare and section-level Tour retain independent selections. Teardown is idempotent; remount starts from authored defaults. No point selector, retry button, timer, provider polling, scheduling, local-target Tour, new binding, callback or C4 peek is added.

The authored story supplies the brief; map markers retain Base16 hue `09` for Recovery. Existing pins and Tours address only the section card. All shapes validate first, then local relationships in supplied order before page-wide Tour/pin checks. Later duplicate IDs fail at `/sections/<index>/operations/<index>/.../id`; an unknown default fails at the section's `/initialOperation`, always using input array indices, never authored IDs. Issues remain value-free `{ code, path }`. Invalid content rejects the whole rich page. Mixed diagrams and targets retain their existing mount-only checks.

Keep every inactive operation, point, field, alternative, prohibition, absence label and notice in the trusted fallback, alongside every mixed section and exact reference. Escape every field and embedded JSON; do not leave dead selection or execution controls. Retain the release's CSP, SRI, anonymous asset loads and no-referrer policy. The section does not fetch content, write storage or send analytics; trusted asset loading remains the host's responsibility.

The complete `2.0.0` example is synthetic, not execution evidence. Synthetic outcomes are still authored claims.

### Decision Table

The stable contract includes diagram-free `decision-table`. All eighteen lenses share the sixteen-section cap, optional pins and CodeLens maxLines. Undeclared versions return `unsupported-version`; unknown string lenses return `unsupported-lens`. Missing or non-string discriminators return `invalid-data`. No implicit migration is provided.

All records are closed: null records and unknown fields are invalid. Fields below are required except those marked optional:

| Record               | Fields                                                                                                                            |
| -------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| DecisionTableSection | `id`, `type: "decision-table"`, `title`, `reason`, `tables`; optional `initialTable`                                              |
| PolicyTable          | `id`, `title`, `policy: "first-match"` or `"unique"`, `conditions`, `rules`, `unmatched`, `cases`; optional `initialCase`         |
| PolicyCondition      | `id`, `label`                                                                                                                     |
| PolicyRule           | `id`, `title`, `cells`, `result`                                                                                                  |
| PolicyResult         | `outcome`, `reason`, `allowed`, `prohibited`                                                                                      |
| PolicyCase           | `id`, `title`, `cells`, `matches`, `explanation`; optional `selectedRule`, `references`                                           |
| PolicyCell           | Exactly `{ kind: "literal", text: string }`, `{ kind: "any" }`, `{ kind: "absent" }`, `{ kind: "null" }` or `{ kind: "unknown" }` |

`any` is allowed only in rule cells and displays **Any (wildcard)**. The other tagged nonliteral cells display **Absent**, **Null** and **Unknown**. They carry no text and are neither empty strings nor wildcards. Literal text is exact display content, never an expression or typed value for the renderer to compare. Literal `*` and literal `null` remain **Literal**, not tagged kinds. Empty literal displays **Empty literal (0 UTF-8 bytes)**; whitespace displays **Whitespace literal**; the literal region preserves exact text in both cases.

| Decision Table boundary                                  | Inclusive range or maximum                                |
| -------------------------------------------------------- | --------------------------------------------------------- |
| Tables per section                                       | 1–16                                                      |
| Conditions per table                                     | 1–12                                                      |
| Rules per table / cases per table                        | 1–32 each                                                 |
| Cells per rule / case                                    | 1–12 each; exactly the condition count in condition order |
| Declared matches per case                                | 0–32; unique permits at most one                          |
| Each allowed / prohibited effect list                    | 0–32 narration entries                                    |
| References per case                                      | 0–32 title entries                                        |
| Literal text                                             | 0–2048 UTF-8 bytes, including empty and whitespace        |
| Title, condition label, outcome and reference entry      | Nonblank, at most 512 UTF-8 bytes                         |
| Section/result reason, explanation and each effect entry | Nonblank, at most 2048 UTF-8 bytes                        |
| Global input / sections                                  | 256 KiB / 1–16; not all maxima need fit simultaneously    |

Local IDs/defaults match `^[a-z][a-z0-9-]{0,63}$`. Table IDs are unique within the section; condition, rule and case IDs are unique within their respective table collections. Equal IDs across collections, tables or sections are valid. Repeated titles are valid. `initialTable` and each `initialCase` resolve inside their owner; omission selects the first record. IDs do not become RefTargets, DOM selectors, hashes or local Tour addresses.

`matches` lists the author's known rule IDs, once each, in supplied rule order. With first-match, the winner must be the first declared match. With unique, at most one match may be declared and that match must win. Any nonempty list requires `selectedRule`; zero matches forbids it and uses the table's explicit `unmatched` result. Unmatched is not an implicit last rule. These checks establish only declaration consistency, not actual matches, exclusivity, authorization or coverage. The renderer never evaluates predicates, compares literals, detects overlaps or infers missing cases.

Every rule's result includes its outcome, reason and both effect lists; the explicit unmatched result always stays readable. Empty effects show **None supplied**, never a permission or guarantee. Omitted/empty references show **No references supplied**. References are literal scenario/contract labels, not fetched sources, cross-lens bindings or passing-test claims. Every new string renders literally without HTML, Markdown, RichText linking or automatic URLs. **Authored matches and outcomes — not evaluated or exhaustive** remains above the matrix.

The semantic matrix has a caption, condition column headers and rule row headers, every rule in authored order and textual **Declared match**, **Declared winner** or **Not declared matched** labels. Inspection leads with the selected case and authored result. **Why this result?** shows the inputs, explanation, matches and identifiers. Open **Effects and references** or **All rules in order** for the remaining evidence. When there is more than one choice, the table and case controls open numbered lists with full titles, IDs and `aria-pressed` states. Focus alone does not select. Escape cancels the chooser before closing inspection. Each table retains its latest case when switching away and back; sections remain independent across collapse/navigation, Compare, schemes and section-level Tour. Fresh remount uses authored defaults. The labelled keyboard-focusable matrix region alone scrolls horizontally at narrow/comparison widths; all prose wraps without ellipsis.

After schema checks, validate local IDs, defaults, cardinality and declarations in supplied order before existing page-wide Tour/pin checks. All issue paths use input array indices, starting `/sections/<index>/tables/<index>`, never authored values:

- Later duplicate table/condition/rule/case IDs: the later `/id`.
- Invalid default: `/initialTable` or the owning table's `/initialCase`.
- Wrong cell cardinality: the rule/case's `/cells`.
- Unknown, duplicate or out-of-order match: the offending `/cases/<index>/matches/<index>`.
- Second unique match: `/cases/<index>/matches/1`.
- Required missing or incorrect winner, or supplied winner without matches: `/cases/<index>/selectedRule`.

Failure issues remain value-free `{ code, path }`. Shape/lower-bound/relationship errors are `invalid-data`; exceeded collection/text/global maxima are `limit-exceeded`; malformed JSON is `invalid-json`. Unregistered strings retain `unsupported-version`/`unsupported-lens`. Decision Table skips diagram-only validation/preparation, including mixed documents. Mixed diagrams/targets retain mount-only `invalid-diagram`/`invalid-target`; occupied containers or unexpected defects return `render-failed`. Any failure rejects the whole rich page, leaving complete separate fallback.

Fallback must contain every inactive table, condition, ordered rule/cell/result/effect, case/input/explanation/match/winner/reference, explicit unmatched branch, absence label and authored notice, alongside all mixed content. Omit dead controls. Escape every field and embedded JSON; keep markup and closing-script strings inert. Preserve CSP, SRI, anonymous/no-referrer asset loads and existing failure behavior. No content request, storage, analytics, evaluation, credential check, callback, new viewer, Tour protocol or local binding is added. The authored story supplies the brief; map markers retain Base16 hue `0C` for Decision Table.

The `2.0.0` release example is synthetic, not audited service policy.

### Identity

The stable contract includes diagram-free `identity`. All eighteen lenses share the sixteen-section cap, optional pins and CodeLens maxLines. Undeclared versions return `unsupported-version`; unknown string lenses return `unsupported-lens`. Missing or non-string discriminators return `invalid-data`. No implicit migration is provided.

Every record is closed; null records and unknown properties are invalid. All fields below are required except those marked optional:

| Record              | Fields                                                                                                                                            |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| IdentitySection     | `id`, `type: "identity"`, `title`, `reason`, `identities`; optional `initialIdentity`                                                             |
| IdentityModel       | `id`, `title`, `role`, `scope`, `encoding`, `normalization`, `ingredients`, `pairs`, `lifetime`; optional `namespace`, `initialPair`, `evolution` |
| IdentityIngredient  | `id`, `label`, `meaning`                                                                                                                          |
| IdentityPair        | `id`, `title`, `left`, `right`, `relation: "same"`, `"different"` or `"unknown"`, `reason`                                                        |
| IdentitySample      | `label`, `values`; optional `scheme`, `encoded`, `key`                                                                                            |
| IdentitySampleValue | `raw`; optional `normalized`                                                                                                                      |
| IdentityValue       | Exactly `{ kind: "literal", text: string }`, `{ kind: "missing" }` or `{ kind: "null" }`                                                          |
| IdentityLifetime    | `event`, `action: "reuse"`, `"replace"`, `"retire"` or `"unknown"`, `reason`                                                                      |
| IdentityEvolution   | `before`, `after`, `existingRecords`                                                                                                              |

`role` names an authored purpose, not a closed domain taxonomy. `scope` states where declared equivalence applies; equal keys in different roles, namespaces or lifetimes never imply the same work or effect. Omitted namespace shows **No namespace supplied**, not an invented default. `encoding` describes the supplied format; `normalization` describes the policy, including an explicit no-normalization statement where relevant. Neither is implemented by the renderer.

| Identity boundary                                                                                    | Inclusive range or maximum                               |
| ---------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Identities per section                                                                               | 1–16                                                     |
| Ingredients per identity / pairs per identity / lifetime entries per identity                        | 1–32 each                                                |
| Values per sample                                                                                    | 1–32; exactly the ingredient count, in ingredient order  |
| Literal value text                                                                                   | 0–2048 UTF-8 bytes                                       |
| Supplied encoded form / key                                                                          | 0–8192 UTF-8 bytes each                                  |
| Title, role, ingredient label, sample label, supplied scheme label and lifetime event                | Nonblank, at most 512 UTF-8 bytes each                   |
| Section/pair/lifetime reason, scope, namespace, encoding, normalization, meaning and evolution prose | Nonblank, at most 2048 UTF-8 bytes each                  |
| Global input / sections                                                                              | 256 KiB / 1–16; local maxima need not fit simultaneously |

Local keys/defaults match `^[a-z][a-z0-9-]{0,63}$`. Identity IDs are unique within their section; ingredient IDs and pair IDs within their respective identity collections. Equal local IDs across owners/sections, duplicate titles and repeated supplied encoded forms/keys are valid. No uniqueness constraint applies to the displayed identity itself. `initialIdentity` resolves inside its section; `initialPair` inside its identity. Omission selects the first record. These IDs never become RefTargets, hashes, selectors or local Tour addresses.

Every sample supplies a value slot for every ingredient, even when `raw` is `{ kind: "missing" }`. Raw and normalized values are independently labelled. Omitted normalized values show **No normalized value supplied**, never a copy of raw. Tagged **Missing** and **Null** carry no text. Literal `null`, `undefined`, numbers as text, markup, empty strings and whitespace retain every supplied character. Empty text shows **Empty literal (0 UTF-8 bytes)**; whitespace is labelled **Whitespace literal** without being trimmed. Whitespace-preserving wrapping regions remain present even when empty.

Scheme labels are literal, not version selectors. Omission shows **No scheme label supplied**; a supplied label cannot be blank. `encoded` and `key` are optional exact strings, not computed output. Omission shows **No encoded form supplied** / **No key supplied**. Empty supplied strings remain valid and show **Empty encoded form (0 UTF-8 bytes)** / **Empty key (0 UTF-8 bytes)** beside the literal regions. Missing, tagged null, literal null, empty and omitted optional text are not interchangeable.

Relations display **Declared same identity**, **Declared different identities** and **Identity relation unknown**, with the author's reason. The declaration concerns only that role within its stated scope; it is not general entity equality, verified key equality, collision freedom or remote-effect deduplication. Equal supplied keys never upgrade unknown to same. The renderer does not generate, hash, normalize, look up, execute, compare for equality or verify uniqueness. **Authored identity relationships — no keys generated or uniqueness verified** stays visible.

The lifetime ledger preserves every event in supplied order. Each entry shows action and reason together: reuse, replacement, retirement or unknown handling. Replacement names fresh work, never automatic reuse of historical receipts. Retry, restart and continuation policies remain authored prose, not a state machine, deadline calculation or execution assertion. Evolution compares **Before**, **After** and **Existing records** consequences; omission shows **No scheme change supplied**. It supplies no operational rollout, rollback or compatibility verdict. All new text is literal, not RichText, Markdown, HTML, executable links or fetched references.

Native identity/pair Button/TabRow selectors use full ID/title names and `aria-pressed`. Focus/hover alone does not select. Each identity retains its latest pair independently when switching away/back; sections remain independent through collapse, navigation, schemes, existing Compare, pin and section-level Tour. Fresh remount restores authored defaults; cleanup remains idempotent. Role/scope/namespace/encoding/normalization/evolution precede the selected pair. Relation and reason precede labelled left/right samples with every ingredient ID/label/meaning, raw and normalized value, scheme, encoded form and key. Samples sit side by side at wide widths and stack left then right at narrow/comparison widths with ingredient associations repeated. Full literal text wraps without clipping or ellipsis. The complete lifetime ledger follows without another selector.

All shapes validate before local relationships in supplied order, then existing page-wide pin/Tour checks. Paths use input array indices under `/sections/<index>/identities/<index>/...`, never supplied IDs, with standard JSON Pointer escaping:

- Later duplicate identity/ingredient/pair ID: the later `/id`.
- Unknown default: its `/initialIdentity` or owning `/initialPair`.
- Wrong sample cardinality: `/pairs/<index>/left/values` or `/right/values`, even when every value shape is valid.

Shapes, nulls, bad keys/enums, blank prose, empty required arrays and bad relationships return value-free `invalid-data`. Exceeded text/collection/global maxima return `limit-exceeded`; malformed JSON returns `invalid-json`. Distinct diagram-free validation/preparation/render/fallback arms precede historical before/after fallthrough. Mixed invalid diagrams/targets retain mount-only `invalid-diagram`/`invalid-target`; occupied containers and unexpected defects return `render-failed`. Every failure refuses the entire rich page without replacing the host fallback. No new callback, option, local binding, target protocol or viewer behavior is added. The authored story supplies the brief; map markers retain Base16 hue `0B` for Identity.

Complete fallback must enumerate every inactive identity, ingredient, pair, sample, raw/normalized value, supplied/omitted/empty scheme/encoded/key distinction, lifetime/evolution field, absence label and authored notice, alongside all mixed sections and references. Omitted namespace, scheme and evolution have notices; empty supplied namespace/scheme is invalid, not an empty-value state. Escape every field and embedded JSON, including markup and closing-script text, and omit dead controls. Preserve CSP, SRI, anonymous/no-referrer asset loads and all release safety policies. The section performs no content requests, storage writes or analytics; host asset loading stays separate.

The complete `2.0.0` release example is synthetic, not verified identity execution.

### Rollout

The stable contract includes diagram-free `rollout`. All eighteen lenses share the sixteen-section cap, optional pins and CodeLens maxLines. Undeclared versions return `unsupported-version`; unknown string lenses return `unsupported-lens`. Missing or non-string discriminators return `invalid-data`. No implicit migration is provided.

All records reject unknown properties. Every field is required unless marked optional. `Key` is `^[a-z][a-z0-9-]{0,63}$`; `Title` and `Narration` are nonblank literal strings of at most 512 and 2048 UTF-8 bytes respectively.

| Record              | Fields                                                                                                                                                                                                                        |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RolloutSection      | Foundation `id`, `type: "rollout"`, `title: Title`, `reason: Narration`, `rollouts: RolloutModel[]`; optional `initialRollout: Key`                                                                                           |
| RolloutModel        | `id: Key`, `title: Title`, `phases: RolloutPhase[]`, `combinations: RolloutCombination[]`, `releaseTogether: RolloutReleaseGroup[]`; optional `initialPhase: Key`                                                             |
| RolloutPhase        | `id: Key`, `title: Title`, `intent: Narration`, `components: RolloutComponent[]`, `gates: RolloutGate[]`, `existingWork: Narration`, `newWork: Narration`, `verification: RolloutVerification[]`, `rollback: RolloutRollback` |
| RolloutComponent    | `component: Title`, `version: Title`, `settings: Narration`                                                                                                                                                                   |
| RolloutGate         | `condition: Narration`, `assessment: "met"`, `"unmet"` or `"unknown"`; optional `evidence: RolloutEvidence`                                                                                                                   |
| RolloutVerification | `check: Narration`; optional `evidence: RolloutEvidence`                                                                                                                                                                      |
| RolloutEvidence     | `description: Narration`, `source: Narration`                                                                                                                                                                                 |
| RolloutRollback     | `mode: "switch-back"`, `"repair-required"`, `"unavailable"` or `"unknown"`, `action: Narration`, `existingWork: Narration`, `newWork: Narration`, `boundary: Narration`                                                       |
| RolloutCombination  | `id: Key`, `title: Title`, `components: RolloutComponent[]`, `compatibility: "compatible"`, `"incompatible"` or `"unknown"`, `reason: Narration`                                                                              |
| RolloutReleaseGroup | `members: Title[]`, `reason: Narration`                                                                                                                                                                                       |

| Rollout collection                    | Inclusive range |
| ------------------------------------- | --------------- |
| Rollouts per section                  | 1–16            |
| Phases per rollout                    | 1–32            |
| Components per phase or combination   | 1–16            |
| Gates / verification checks per phase | 0–32 each       |
| Combinations per rollout              | 1–32            |
| Release groups per rollout            | 0–16            |
| Members per release group             | 2–16            |

The global 256 KiB UTF-8 cap applies before parsing; maxima need not fit simultaneously. Data is never truncated. Rollout IDs are unique within their section; phase and combination IDs are unique within their respective rollout collections. `initialRollout` and each `initialPhase` resolve locally; omission selects the first record. A repeated release-group member is invalid by exact string equality, without trimming, case-folding or alias resolution. Repeated names across groups, component lists or sections are independent descriptions, not registry references.

Validate shapes before local relationships in supplied order, then preserve page-wide pin/Tour checks. Later duplicate rollout/phase/combination IDs fail at their later `/id`; unknown defaults fail at their fields; repeated members at the later `/releaseTogether/<index>/members/<index>`. Paths use input indices under `/sections/<index>/rollouts/<index>`, never supplied values, with standard JSON Pointer escaping. Invalid shapes, keys, enums, blank prose, minima and relationships return closed value-free `invalid-data`; exceeded byte/collection/global maxima return `limit-exceeded`. Malformed JSON returns `invalid-json`. Distinct diagram-free validation/preparation/page/fallback dispatch avoids historical TraceDiff fallthrough. Mixed diagram/target failures remain atomic `invalid-diagram`/`invalid-target`; occupied containers or unexpected defects return `render-failed` and leave complete host fallback intact.

Phases are ordered authored snapshots, not observed progress, safe deployment steps or a branching planner. Ordinals show supplied reading order only. Initial selection is not deployed state. Native Button/TabRow controls display full rollout/phase ID and title with `aria-pressed`; every phase remains selectable with unmet or unknown gates. Focus/hover alone changes nothing. Each rollout retains its own phase when switching away/back; normal cards preserve choices through collapse, navigation, schemes, pin/Compare and section-level Tour. Fresh remount restores defaults; cleanup remains idempotent. Local IDs never become RefTargets, local hashes or local-target Tour bindings.

The selected snapshot shows intent, every component/version/settings description, gates, **Existing work**, **New work**, **Planned verification** and **Rollback**. Gates display **Author says met**, **Author says unmet** or **Unknown**. Evidence sits beneath its gate/check with separate **Supplied evidence** and **Supplied source** labels; omission displays **No evidence supplied**. A check is a planned check, not a renderer-verified result. A supplied claim beside an unmet gate never changes that assessment or authorizes progression. Empty lists display **No gates supplied** / **No verification checks supplied**, not readiness or completed verification. Sources remain literal descriptions: never validate, link, fetch or execute them.

Rollback keeps mode, action, existing work, new work and boundary together, even for unknown/unavailable reversal. Modes display **Switch-back described**, **Repair required**, **Rollback unavailable** or **Rollback unknown**. Existing obligations are not canceled or migrated just because new admission switches back. No rollback button or executable command is created.

Every combination and release group for the selected rollout remains readable below the snapshot. Combination components are independent descriptions, not cross-references to phase components. Labels are **Authored compatible**, **Authored incompatible** or **Compatibility unknown**, with full reasons. Finite supplied cases are not an exhaustive matrix; unknown means neither safe nor unsafe. No component merging, setting comparison or semantic-version comparison occurs. Groups describe authored release-together constraints, not development order or phase dependencies. Empty groups display **No release-together groups supplied**, not permission to ship independently.

**Authored rollout plan — not deployed state, verified evidence or permission to proceed** stays visible. All text renders literally, without RichText, Markdown interpretation, authored HTML or automatic links. Full settings, names, versions, sources and rollback descriptions wrap without clipping or ellipsis; desktop detail columns stack in reading order at 390px and comparison widths. Existing Base16 tokens and visible native keyboard focus are retained. The authored story supplies the brief; map markers retain hue `0D` for Rollout. No deployment, activation, environment probe, readiness computation, content request, storage, analytics, callback, option or shared viewer change is added.

Complete fallback includes every inactive rollout, phase, component, gate, supplied evidence/source, work class, check, rollback mode/action/work/boundary, combination, group/member, all absence notices and the authored-plan notice, alongside every mixed section. Escape every field and safely embed JSON, including closing-script/markup text; omit dead phase/execution controls. Preserve CSP, SRI and anonymous/no-referrer asset loading. Asset loads remain separate from renderer interactions. Missing, blocked or integrity-failed assets and disabled JavaScript must leave this content readable.

The complete `2.0.0` example is synthetic, not verified execution or a live deployment.

## Claims and private content

Examples use fixed synthetic content. Narration, role labels, coverage, source provenance, expected output, normalization policies, dependency pins, signal definitions, classifications and controls are authored claims, not observed execution, replayed cases, passing tests or security approval. The renderer never applies normalization, verifies a repository, captures a fixture or publishes the text. Keep authored markup and closing-script text inert in both rich content and host fallback.

Keep private content local unless its host and asset-loading policy are explicitly approved. Release discovery alone authorizes neither public CDN use nor publication of private walkthroughs. Complete readable fallback and restrictive host security are mandatory; see [host duties](README.md#host-security-and-fallback-duties).

## Consumer selection protocol

The installable `skills/aqua-cutter/` entry implements selection outside the browser. The caller supplies the story and evidence. Start at `skills/SKILL.md` for this release’s presentation guidance. Each exact schema has its own component and layout list in `skills/capabilities.json`.

1. Read `current.json` once when starting a new walkthrough.
2. Resolve and verify that pointer's manifest, containment and renderer-version agreement.
3. Read that release's default schema and matching authoring guide.
4. Generate the exact declared schemaVersion and validate offline with that release.
5. Mount using that release and retain complete readable fallback on failure.
6. Save the exact renderer/schema selection outside the payload. The skill writes `selection.json` in its working directory. Preserve the public commit as well as the version; a source preview is never a release pin.
7. Write immutable versioned asset URLs and the manifest's integrity values for both assets into generated HTML.

Generated HTML never contains current/latest asset URLs. Existing pins never consult the pointer again. An upgrade requires an explicit new selection. Missing releases and unsupported schemas are errors, never automatic migration permission. The browser renderer performs no metadata discovery.
