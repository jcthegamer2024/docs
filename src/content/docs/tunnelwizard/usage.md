---
title: "Usage"
sidebar:
  attrs:
    data-icon: file-text
---

## Select your route

1. Run `/tw wand` and hold the TunnelWizard wand in your main hand. Right-click a block near a connected TCC node to add it. Select the start, any guides needed to distinguish branches, then the end. Left-click removes the last guide. Sneak-left-click near a guide removes the nearest guide. Small block cubes mark selected nodes while you hold the wand. Track A uses emerald for the start and diamond for the end. Track B uses gold for the start and amethyst for the end. Smaller cubes mark intermediate guides. The markers are visible only to you.
2. For a shared tunnel, run `/tw mode dual`. Select the first track as A. Run `/tw track b` and select the second track. Use corresponding endpoints. B may be selected in reverse. The plugin pairs nearby points across the tracks and uses their mean elevation. It rejects ambiguous, intersecting, or poorly matched routes.

## Prepare a tunnel template

1. Construct a sample tunnel in the world. Include its full cross-section and the air inside it when making your WorldEdit selection. Stand inside at the intended track level, facing from the first slice toward the last, and run `//copy`. Pick that source-world direction with `/tw direction <north|east|south|west>`. Default forward is south.
2. One slice repeats the same cross-section. Three slices repeat A, B, C in order. Other depths work as well. Phase advances using cumulative 3D distance, including on gradients. The clipboard origin controls the starting phase and vertical reference. Automatic centring uses the full width, including half-block centres, and can be disabled with `/tw centre false` to use the clipboard's lateral origin.
3. Use `/tw offset x <value>` to move right along the route, `/tw offset y <value>` to move up, and `/tw offset z <value>` to shift the pattern forward. The selected endpoints still clip the tunnel. Use `/tw info` to check the current settings.

## Override the tunnel floor

### Vanilla blocks

Use `/tw floortype minecraft:stone_bricks` to lay a uniform floor across the template width. The floor follows the same sweep as the tunnel and steps down on gradients where a full block would intrude into the clearance envelope. If a floor tile conflicts with either rail, TunnelWizard tries the cell one block below and applies the same clearance and protection checks there. The override respects both selected rails, existing rails and their supports, configured track-bed protection, and replacement policies.

### Nexo custom blocks

With Nexo installed, use `/tw floortype nexo:<id>` for a static note-block custom block. The floor uses Nexo's encoded block state so the player's preview and the WorldEdit history use the same block. Furniture and note blocks with directional, falling, or storage mechanics are outside this integration. Apply the server's Nexo resource pack to see the custom model. [Nexo note-block mechanics](https://docs.nexomc.com/mechanics/custom-block-mechanics/noteblock-mechanic)

### Restore the template floor

Use `/tw floortype clipboard` to restore the original template floor. The setting applies to the current player session. Changing it clears any pending preview, so run `/tw preview` again before confirming.

## Preview, build, and undo

* `/tw preview` shows the first 10 blocks by default. `/tw preview 20 100` shows 20 blocks starting 100 blocks along the route. Move close enough for the server to send the relevant chunks. The preview is private and takes a snapshot of the clipboard for confirmation. Sneak-right-click with the wand also starts a preview.

:::note
The preview captures your clipboard. Copying another template after previewing does not change the pending build.
:::

* `/tw confirm` checks the entire route, including terrain, protection and editor limits, before beginning the edit.
* `/tw cancel` clears a pending preview. `/tw clear` clears guides and the preview. Editing is serialized per world. If terrain changes during batched placement, the operation stops and reports that a partial edit may remain.
* After a completed edit, `/tw undo` undoes the matching latest applied WorldEdit history entry. `//undo` uses the same entry. If another WorldEdit edit is above it, resolve that history first. If an editor build does not expose a recognizable history entry to TunnelWizard, use ordinary WorldEdit history.

See [Commands and Permissions](../commands/) for the full command list.
