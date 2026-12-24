---
title: "Editing and Recovery"
sidebar:
  attrs:
    data-icon: file-text
---

Select with `/cw select` or punch toward a saved display while holding the map in the main hand, or offhand with empty main hand. Use `/cw edit` to restore saved settings. Select a profile again to opt into its latest settings. Preview, generate and confirm.

Regeneration stages replacement before retiring old displays. Repair uses saved matrices and checks missing/duplicate displays. Undo and redo restore revisions without recalculation.

Bulk removal such as `/killall` is recovered from committed networks. Reload checks missing displays. Automatic checks wait for normal chunk loading; `/cw repair <network>` explicitly checks unloaded chunks too. Intentional deletion remains deleted.

Geometry, journals and repair writes run off-thread; explicit chunk requests use Paper async loading. Entity changes and LOD visibility run on the server thread. Automatic checks use spawn-per-tick budgets; LOD updates stagger across ten ticks and cover viewed masts.

#### Extending and joining

Extend away from the selected endpoint, retaining existing displays. Connect creates a separate bridge with exact attachments; inspect after adjacent edits.

Run `/cw join` within 24 blocks of facing single-track ends, up to four blocks apart and 0.75 blocks cross-track offset. Specify both UUIDs if ambiguous. Compatible saved geometry, height references and modes are required. Preview green and use `/cw join confirm`. Undo treats the merge as one operation. Shared-mast and bridge networks cannot join.

New single-track guides within two blocks of a clear facing endpoint can reuse its attachment without duplicating fixtures, subject to validation. Regenerate attached networks if the original holder changes.

#### Deletion and fixtures

`/cw highlight [network] [span]` highlights cyan. `/cw delete [network]` highlights red; confirm within two minutes. Cancel clears pending actions.

Aim at a fixture and run `/cw select fixture [network]`. Highlight with `/cw highlight fixture`, delete with `/cw delete fixture` then `/cw delete fixture confirm`, or flip with `/cw flip` then `/cw flip confirm`. Flip preserves attachment and works for standalone poles or one-piece single-track holders, not shared or separate mount/arm assemblies.

For individual changes, use [Fixture Model Replacement](../fixture-model-replacement/) to swap a compatible model or [Fixture Movement](../fixture-movement/) to move an overhead holder or pole and refit the connected wires. Both provide previews, confirmation and undo/redo. Position and model overrides persist and are reapplied on uniquely matched regeneration.
