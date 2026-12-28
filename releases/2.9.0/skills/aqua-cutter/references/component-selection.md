# Match the picture to the question

Use only rows available in the selected schema. Names in backticks are section types unless marked as visuals. Open the complete example named in the last column under `examples/` (add `.json`); its own schema applies. Use the chosen root's complete example for the envelope. Never copy an example's claims.

| Supplied point | Use | Avoid | Example |
| --- | --- | --- | --- |
| A request takes a different route | `trace-diff`: align the same input in both diagrams, mark the first divergence | Two unrelated diagrams, or calculating a diff from colours | trace-diff |
| One path and its order | `trace`: name the path and successive handoffs | Implying a structural link ran | trace |
| Responsibility moves | `c4`: compare the same level in each revision | A whole system to explain one conditional | c4 |
| Data crosses a boundary | `data-flow` tied to the matching C4 pane | Treating data movement as runtime ordering | data-flow |
| An exact change in code | `code-lens`: show a hunk with context, line ranges and omissions | Rephrased source presented as literal | code-lens |
| Failure or impact | `what-breaks` for a failure path; `impact` for affected surfaces | Calling a possible failure an incident | what-breaks, impact |
| An obligation changes over time | `lifecycle` for states; `event-model` for command, event and resulting view | A route when the point is retained state | lifecycle, event-model |
| A promise changes | `contracts` for the interface; `corpus` for the supplied cases | Claiming coverage from one example | contracts, corpus |
| A decision turns on inputs | `decision-table` for matched and unmatched outcomes | Asserting the UI executes predicates | decision-table |
| Two identities are compared | `identity` with the given ingredients, scope and lifetime | Inferring equality from a similar display name | identity |
| A retry leaves work behind | `recovery` with known, unknown and retained obligations | Implying a retry occurred | recovery |
| A choice has a cost | `tradeoffs` for supplied alternatives and reasons | Making the decision for the caller | tradeoffs |
| A signal explains an outcome | `telemetry` with unit, scope and provenance | Treating a target as a measurement | telemetry |
| Readers need a guided sequence | `tour` pointing to existing material | A second copy of each explanation | tour |
<!-- requires sections-only -->
| A plan is phased | `rollout` with coexistence, gates and rollback | Reporting a plan as deployed state | v1.0.0 |
<!-- requires story -->
| A plan is phased | `rollout` with coexistence, gates and rollback | Reporting a plan as deployed state | v2.0.0 |
<!-- requires call-flow-diff -->
| Nested calls changed | `call-flow-diff` for supplied call pairs | Treating a static dependency as a call | call-flow-diff |
| A plan or concurrent outcome changed | `query-plan-diff` or `transaction-conflict` with supplied observations | Inventing engine output or a winner | query-plan-diff, transaction-conflict |
<!-- requires diagram -->
| A static model is the proof | `diagram` with source and a readable description | A generic diagram when inspection needs typed evidence | diagram |
<!-- requires story-figure -->
| Movement explains the outcome | `story-figure` with `figure` visual and an ordered transcript | Motion instead of an exact recorded trace | v2.2.0 |
| A variable drives the change | `state-stepper`, `budget`, `schema-evolution` or `knob-table` for transitions, totals, field changes or settings | A viewer that suggests live configuration | explainers |
<!-- requires change-comparison -->
| Watch one architecture change, then compare both sides | `change-comparison` for removed, renamed, modified, added or moved services | Request paths (`trace-diff`), typed system models (`c4`) or an empty side (`diagram`) | change-comparison |
<!-- requires redline -->

## Review visuals, not new sections

`examples/v2.9.0.json` shows these together. Use one visual per stop. Give it a label. Don't combine a review visual with stop motion.

- **Redline** (`redline`): compare two complete literal statements, usually with `contracts`. For code use a hunk instead.
- **Spotlight** (`spotlight`): link the primary `code-lens` hunk. `firstRow` and `lastRow` count displayed diff rows from one, including context and deleted rows. Do not substitute file line numbers. Leave the full hunk in inspection.
- **Sandbox** (`sandbox`): bind the primary `decision-table`, optionally selecting `initialCase`. Let the reader change one input case and observe the supplied result. Do not simulate new outcomes.
