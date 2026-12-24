---
title: "Configuration and Clearance"
sidebar:
  attrs:
    data-icon: file-text
---

TunnelWizard's server settings are in `plugins/TunnelWizard/config.yml`.

## Clearance and protection

### Automatic clearance

The default clearance is the largest uninterrupted rectangle of clipboard air above the origin at the lateral anchor that fits through every repeating slice. This leaves exterior air and decorative pockets outside the clearance calculation. The generated tunnel follows the route with upright cross-sections. One-block-deep arches with an inferred opening step together on grades. The walls and stair ribs share a grid cross-section, and an extra block of curve clearance widens the centre of the arch so the ribs stay attached to their walls. Voxel edges and partial block shapes count in the clearance test. Walls and trim can move outward by a voxel where the grid needs extra space.

### Custom clearance and vehicle dimensions

Configure clearance width and height, lateral and vertical margins, and the extra lateral overhang allowance in `config.yml`. If the automatic rectangle does not reflect the design, set explicit `clearance.template-bounds` within the template. The additional vehicle envelopes are evaluated per selected railway. The default dual mode fallback fits up to 1.5 blocks wide by 2 blocks high per rail and uses the shared template's air rectangle as well.

:::caution
Use measured dimensions for your actual TrainCarts models. TCC geometry alone cannot establish how far a vehicle model extends or swings on a curve.
:::

### Excavation and protection

Clipboard air excavates by default. The `REJECT` clearance policy rejects template blocks that would need carving. The default `CARVE` policy can remove conflicting raster edges, and confirmation reports the number of cuts. Protected blocks and undersized train envelopes can stop confirmation. Rails and existing block entities are protected. Configure a bed width and depth to protect ordinary blocks under TCC tracks, a track height to extend that protection above the reference, and add material protection for custom infrastructure. The editor uses the player's WorldEdit limits and masks and the installed editor's extent-based protection. Applicable protection plugins must integrate with that editor.

## Preview and limits

* The preview section controls the default and maximum length, expiry, and display budget.
* The template section controls initial orientation, offsets and centring, and maximum clipboard dimensions.
* The geometry and performance sections limit route length, planned block count, and editing work per tick.

## Troubleshooting clearance

* If confirmation reports that a protected block obstructs clearance, inspect the reported coordinates and block type. Adjust the template or route when the protected block must remain.
* If a floor tile would obstruct either track, TunnelWizard tries one block lower. Both positions still obey protection and replacement rules. A rejected floor tile can still allow excavation of unprotected terrain above the fallback.
