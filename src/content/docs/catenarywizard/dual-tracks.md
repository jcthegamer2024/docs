---
title: "Dual Tracks"
sidebar:
  attrs:
    data-icon: file-text
---

Run `/cw clear`, select a profile and run `/cw dual`.

1. Select matching start/end cross-sections on the left track and run `/cw dual left`.
2. Capture the right track in the same direction with `/cw dual right`.
3. Choose `/cw dual masts auto`, `shared` or `outer`. Preview with `/cw dual preview models`.
4. Generate and confirm once. Both runs save as one network.

Auto (default) uses shared masts where calibrated holders fit, otherwise single holders, with exact anchors at transitions. It may use outer masts throughout. Outer masts use independent spacing and stagger. Inspect with `/cw support inspect left <index>` or right.

Shared masts trim up to eight blocks of longitudinal mismatch to the common length, preserving captures. Cross-sections match horizontally. With support scaling enabled, holders can alternate tips inward/outward within limits. Use `/cw stagger <distance>`, `reverse` or `0`. Incompatible sections are marked red and omitted; every placed span must pass limits.

Calibrate a dual-mast role with start/end at left/right tips, POSITIVE\_X axis, equal Y/Z and scaled separation equal to native-length.

#### Scissors crossovers

Capture both diagonals in the same direction with guides away from the crossing. Auto detects the side swap, uses outside supports and keeps the centre clear. Requires distinct at-grade TCC traces with contact wires within crossing height tolerance. Straight routes need separate captures.

#### Blocked poles

Auto and default single-track TCC pole layouts check captured rails and sampled branches, try the opposite side, then adjust spacing. Extended spans may reach 35% beyond maximum spacing and 1.55× native model length subject to model and clearance limits. Recapture after branch changes.

#### Turnouts

Mark common track, left branch and right branch in order. Run `/cw dual junction` then `/cw dual preview models`. One wire run covers the stem; both branches share the fork attachment and then use outside masts. Use short variants and single-holder masts. One split at a time; capture merges from the common side.
