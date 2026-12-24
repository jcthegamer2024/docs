---
title: "TC-Coasters Integration"
sidebar:
  attrs:
    data-icon: file-text
---

Install TCCoasters, Train\_Carts and BKCommonLib. Paper 26.3 build 261 smoke testing used TCCoasters 2.0.3-SNAPSHOT-423, TrainCarts 2.0.6-SNAPSHOT-1788 and BKCommonLib 2.0.7-SNAPSHOT-2112.

| Command                         | Behaviour                                                    |
| ------------------------------- | ------------------------------------------------------------ |
| /cw alignment manual            | Selected points and polyline/smooth path                     |
| /cw alignment tcc\_snap         | Projects points onto nearby curves                           |
| /cw alignment tcc\_trace        | Follows sampled connections; default when compatible         |
| /cw track inspect               | Nearest connection, references, tangent, up and item details |
| /cw track trace                 | Capture and preview alignment                                |
| /cw track preview               | Railway and snapped guides                                   |
| /cw track refresh               | Re-read railway, clear support adjustments and confirmation  |
| /cw track offset                | Session reference offsets                                    |
| /cw track models                | List calibrations                                            |
| /cw track calibrate \[ \[save]] | Inspect model and save offsets with admin permission         |

Add guides beyond junctions to resolve ambiguity and distinguish parallel tracks. The tracer excludes reversals between outgoing branches; live switch signals and destinations are not used. Routing and wire clearance are independent. Shorter variants may be required.

Saved networks retain captured geometry. Explicit refresh or guide edits can fetch fresh geometry. Mixed-source extensions become captured manual alignments. Existing displays and saved geometry do not require the optional plugins.

#### Automatic following

New TCC\_TRACE installations bind exact source connections and follow completed node edits up to 12 blocks by default. Branch and track object edits can refresh routes. Replacement is staged only after validation. Use `/cw track follow on <network>`, `off` or `status`. Manual, snap-only, joined and captured manual extensions stay fixed. A uniquely identifiable two-edge replacement can follow a node insertion. Ambiguous or removed routes retain existing placement and require retracing. Unobserved events require explicit refresh.

Use `/cw track follow recover <network>` for older unbound installations with moved guides. A matching guide must identify one coaster; preview and confirm recovery.

#### Rail reference calibration

`integrations.tccoasters` in config.yml controls detection, offsets, banking and limits. Track offsets use the A-to-B frame. track-models.yml uses native item-model keys and effective item-local offsets with object orientation, flip, width, matrix and display size. Calibrate client pivots and transforms. Banking optionally follows track up; wire height remains world Y and masts upright.

Missing model metadata falls back to curve and global/session offsets. The adapter uses upstream object definitions rather than Bukkit entity searches. Sampling is budgeted on the server thread; geometry runs on a worker. Core path-length limits may be stricter than integration limits.
