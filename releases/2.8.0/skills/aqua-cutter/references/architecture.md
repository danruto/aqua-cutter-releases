# Structure, route or revision?

Use `c4` to show who owns what. Keep people and software systems at context level, deployable units at container level, and internals of one unit at component level. Label the connection with the responsibility. A C4 link alone says nothing about the order in which requests run.

For a revision, hold level and scope constant. Compare the two supplied panes. Keep common names stable and mark the stated additions, removals and changes. Don't infer a combined graph or infer that equally named subjects are identical. For a single route use `trace`; for a change in behaviour use `trace-diff`. The base example is `examples/c4.json`.

Preserve exact addresses. A connection is identified locally by `from`, `to`, the **full** label and zero-based `occurrence` among identical triples. Zero means first, not absent. Never reuse an occurrence from the other pane without checking. Avoid putting machine indexes in narration.
<!-- requires diagram -->
## Native diagram

For native C4 levels see `examples/native-c4.json`. Use a standalone `diagram` section only when the diagram itself, rather than a comparison, drill or path, carries the point.
<!-- requires alternateViews -->
## Lanes and journeys

Use `alternateViews` on a C4 or flowchart pane when grouping or ordered traversal helps. A lane groups responsibilities; a journey orders the supplied stops. Declare each node once, keep directed relationships local, and qualify repeated links. An omitted `connections` filter and an empty one are different. See `examples/v2.5.0.json`. A curated journey isn't execution evidence.
<!-- requires stream -->
## Check the native target separately

On older readers a long flowchart edge can wrap. The native change marker may need line breaks in its label even though the diagram source and lane relationship use spaces. If validation passes but mounting reports `invalid-target`, inspect the matching element's `data-from`, `data-to` and `data-label` in a separate diagram mount of the exact source with this renderer. Preserve the source and every intended marker. Use the observed address, including any newlines, then mount again. Do not guess where text wraps.

If this layout cannot encode a boundary, role or proposal directly, keep that meaning in the pane's steps or node descriptions. Mark proposed links explicitly. Never let a future path look operational.
<!-- requires stage -->
## Full map

Let the map provide context. Don't offer a second architecture drawing of the same material. Keep role, name, description and technology distinct. Prefer top-down for a branching route and preserve the full labels at reading size. Use the exact source when verifying a target.
<!-- requires atlas -->
## Authored atlas

Only with `atlas`: enrich the owning pane's `alternateViews`. Use topics to isolate supplied questions, not to invent new relationships. Cover all authored links across topics. Keep boundaries disjoint or nested. Omit unknown roles, preserve the full label when using `shortLabel`, and mark a proposal only if the caller did. See the C4 section in `examples/v2.9.0.json`.
