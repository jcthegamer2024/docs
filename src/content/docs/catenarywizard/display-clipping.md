---
title: "Display Clipping and LOD"
sidebar:
  attrs:
    data-icon: file-text
---

With admin permission run `/cw clipping model list`. Use `/cw clipping model support-arm/default 1.25` for 125% fitted bounds. Native item models use namespaced keys; custom model data/block displays use role/variant. Omit multiplier to query; reset clears; 0 disables bounding-box culling; positive values up to 16.

Default multiplier is 1. Custom models can define bounds.min/max; display-width/height provide minimum or fallback dimensions. Saved installations retain dimensions until rebuilt. Client frustum tests boxes, not meshes. Overrides update loaded displays in batches and apply on chunk load, including active LOD. Model overrides take precedence over `/cw clipping wire wire-2000 1.25`.

#### Distance-based mast models

Add lod to the exact mast model or variant (support-arm for combined mast/cantilever).

```yaml
lod:
  distance: 48
  item-model: 'example:mast_lod'
```

The example key is a placeholder for your own item definition. Preserve pivot, attachments, dimensions and display transform. Alternatively set lod.custom-model-data. Base material remains. Each player switches by distance from display origin with a two-block return buffer. lod.reference-point \[x,y,z] measures from player feet to a calibrated local point. Paper tracking and render distance still apply. Regenerate older placements.
