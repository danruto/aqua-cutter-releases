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
<!-- requires motion -->
## Motion on a stop

Use `motion` to follow a supplied path on the map, not to repeat the opening. Check every edge in the correct pane. Keep readout labels fixed and update values on arrival. For the full binding and beat syntax use `examples/v2.8.0.json` and the Stop motion section of the guide.
