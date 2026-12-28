# Motion explains a change

If nothing meaningfully travels, changes state or changes value, use a still. Keep the subject recognisable at both ends. Only one thing needs attention at a time. Use straight, right-angled connections. Show the destination long enough to read the outcome, even when motion is reduced. Never treat illustrative travel time as measured duration.
<!-- requires figure -->
## Figure

Use a flow for a travelling subject, a queue for changing membership or a consolidation for many things becoming one. Bind the `figure` visual to its own `story-figure` section. Keep the transcript readable at each settled beat. Start with `examples/v2.2.0.json`, `examples/story-figure-queue-walkthrough.json` or `examples/story-figure-consolidation-walkthrough.json`.
<!-- requires stacked -->
## Animated opening

When `animatedOverview` is required, give the reader a short explanation before detail. Use `stacked` for one shared axis, `split` only if the second block helps locate the change. Keep one action in focus. Start at zero, leave a readable hold for every chapter, and keep playback time distinct from domain time. See `examples/v2.6.0.json`. Choose a schema without this requirement if the supplied material does not justify motion and the selection is not locked.
<!-- requires composed -->
## Composed opening

Use `composed` when several beats share one stable scene. Choose the top frame for a short running caption; choose aside when the supplied chapter order needs a visible index. Keep the same blocks and subjects between beats. Update only the changed values. For chronology, position a shared cursor rather than animating several panes independently. See `examples/v2.7.0.json`.

### Show which inputs are missing

Give each expected input a named slot in a fixed lane. Show its state in `tag` and pair a receipt mark with a word. Use `tone` only as a second cue.

Move the subject to the join on its return beat. Tags appear at the start of a beat, so show “Awaiting confirmation” during the return and mark receipt on a separate confirmation beat.

Put the confirmed total and the missing name in the join’s `note`. Keep every receipt and the total visible when the combined result leaves. Keep notes short and mark up to four cards, the slots plus the join or output, so a phone shows them together. If the pin lacks `composed`, use a still or plain text with the same names, states and reason for waiting.

### Show a missed interval

Put both candidate boundaries on one `ordinal` timeline in your subject’s own units, such as rows, pages or elapsed hours. The scale shows authored values, not a clock or measured latency. Give each boundary a fixed marker whose label names its value. Mark the gap between them with a `neutral` span that includes its start and excludes its end.

Keep the scale, markers and span in place. Move only the cursor, `now`, from one candidate to the other. Keep each `nowLabel` short: the candidate and its check status, such as “B · Rechecking”.

Use the caption to say what the first candidate misses and what the second covers. Include a control case where both candidates agree, so the reader knows when the gap matters. Show the proposal and the pending recheck on separate beats. Use `success` only after the recheck passes. If the pin lacks `composed`, use a still or plain text with both boundary values, what falls between them and the check status.
<!-- requires motion -->
## Motion on a stop

Use `motion` to follow a supplied path on the map, not to repeat the opening. Check every edge in the correct pane. Keep readout labels fixed and update values on arrival. For the full binding and beat syntax use `examples/v2.8.0.json` and the Stop motion section of the guide.
<!-- requires chapter-decisions -->
## Branching opening

Select `chapter-decisions` explicitly. See `examples/v2.10.0.json`. Use a top-frame composed opening with one fixed route, never a Sandbox stop with motion. Bind a chapter’s `decision` to a decision-table section and a local table, with one path per case including unmatched cases. Choose `case` to explore authored inputs, or `prompt` to wait for an explicit answer. Each path lists later chapters in declaration order, stopping at its end or another decision. Check each possible movement for one direct link. No rules are evaluated and no work is performed.

### Show what a decision changes

Keep every alternative on one route. Label each outgoing link with the action and its possible effect (`showLabel: "always"`). Put the current value and status together in one chapter-mapped `note` at the fork. Keep lifecycle tags separate. Name a simulation on the stage.

At a `prompt`, frame the fork and both destinations equally with `mark`. Leave every outgoing link unmarked with zero `weight`. Only the case buttons answer the question. In each chosen chapter, mark the fork, selected link and destination. Give that link positive weight so its shape distinguishes it without colour. Separate a pending check from its verdict and keep the selection through the last chapter.

On a narrow screen, check that the labels, value and status fit together. Inspect, rewind and take another path: inspection must leave the question open and rewind must clear every effect. Without `chapter-decisions`, use a still or text that states the pending value and each conditional outcome, including any uncertainty.

<!-- requires change-comparison -->
## Change comparison

Use `change-comparison` to show one architecture change in steps. See `examples/change-comparison.json`. Keep one card for a rename and use two for a replacement. Bind the section to a stop with a `figure` visual. Keep the opening `animatedOverview`. Animated rests at Summary so readers can compare the result with Before, After or Swipe.
