---
title: "Quick Start"
sidebar:
  attrs:
    data-icon: file-text
---

1. Run `/cw clear` and `/cw wand`.
2. Choose alignment: `/cw alignment manual` and right-click along the track centreline, or `/cw alignment tcc_trace` with the optional track plugins installed. Mark start and end and add guides beyond junctions. Verify with `/cw track trace`.
3. Run `/cw profile select <profile>`.
4. Run `/cw preview models` (or `/cw preview` for particles). Resolve red clearance or spacing warnings.
5. Run `/cw generate Northbound`, review the summary and run `/cw confirm`.

| Profile       | Use                            |
| ------------- | ------------------------------ |
| standard      | 22-block nominal spans         |
| short-span    | 11-block spans, tighter curves |
| adaptive-span | Mixed straights and curves     |

Guide nodes appear as small blocks. Aim for an aqua outline and right-click to select in yellow. Left-click undoes the last point; sneak-left-click removes the aimed guide. Use `/cw pos add <x> <y> <z>` for exact coordinates.

Automatic supports distribute across the alignment; fixed supports use each node; hybrid redistributes between anchors. Actual 3D attachment length determines deformation. Clearance checks the selected railway path, not surrounding blocks.
