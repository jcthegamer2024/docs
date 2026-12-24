---
title: "Limitations"
sidebar:
  attrs:
    data-icon: file-text
---

## Geometry and block states

* Directional blocks use cardinal rotations, and stair corners depend on neighbouring stairs. Curves and diagonal routes are approximated using Minecraft's block grid.
* Walls, support-sensitive blocks and multi-block patterns interrupted by curves or endpoints may require manual adjustment. Existing neighbouring blocks can also affect the result.

## Clipboard data

* Sanitised vanilla banner patterns can optionally be retained. Other clipboard block-entity data and all clipboard entities are excluded.
* Existing entities and TC-Coasters nodes are left untouched.

## Performance and previews

* Tunnel size is subject to configured block limits. Edits operate in already-generated chunks.
* Pending previews are session-specific and expire.
* Previews may omit chunks not yet sent to your client, and neighbouring blocks at the preview boundary may affect the final appearance. Clipboard block-entity data is not rendered in previews.

## Server compatibility

See [Installation and Compatibility](../installation/) for supported server environments.
