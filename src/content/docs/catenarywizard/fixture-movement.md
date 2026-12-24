---
title: "Fixture Movement"
sidebar:
  attrs:
    data-icon: file-text
---

:::note
Available in CatenaryWizard 0.7-BETA.
:::

Move a pole or overhead holder to align with a gantry beam or other structure. Connected contact wires, messenger wires and droppers are refitted automatically. Shared dual-track holders retain both wire connections, while neighbouring fixtures and the railway alignment remain unchanged.

#### Move a fixture

1. Aim at the pole, arm or mount and run `/cw select fixture`.
2. Run `/cw move fixture` while holding the editor map or selection wand. The map can be in your offhand with an empty main hand.
3. Right-click to preview a position on the targeted block face. In open air, aiming uses the original fixture's distance. Sneak-right-click to grab the fixture, aim to drag it, then release Sneak to hold the preview.
4. Check the holder and wires. Run `/cw move fixture confirm` to save or `/cw move fixture cancel` to discard.

#### Align to a gantry beam

Select the mount or holder on each independently generated track and reposition it separately. For a gantry beam running along X, lock movement to Z to line up the mounts while keeping their X positions and heights.

```
/cw move fixture
/cw move fixture axis z
/cw move fixture snap 0.125
```

Aim at the beam and confirm the position. Use `axis y` to adjust height, `axis free` to move along all axes or `snap off` for unrestricted aiming. Snap steps such as `1`, `0.5`, `0.25` and `0.125` are in blocks.

#### Exact positioning

| Command                                    | Effect                                                                               |
| ------------------------------------------ | ------------------------------------------------------------------------------------ |
| `/cw move fixture offset 0 0.25 -0.5`      | Raise the current preview by 0.25 blocks and shift 0.5 blocks towards negative Z.    |
| `/cw move fixture position 120.5 72 48.25` | Place the component's calibrated reference point at the specified world coordinates. |
| `/cw move fixture reset`                   | Preview restoring its automatically generated position.                              |
| `/cw move fixture confirm`                 | Save a move or reset.                                                                |
| `/cw move fixture cancel`                  | Discard the preview.                                                                 |

Exact positions use the calibrated LOD reference point when configured, or the start attachment otherwise. Axis lock and snap apply to interactive aiming.

Moves support `/cw undo` and `/cw redo` and persist across restart and repair. Regeneration reapplies an override when the original assembly and wire contacts match uniquely. Resetting a position preserves its model override.

#### Limits and permissions

The new wire span must fit the connected models' scale limits. Configure default snap, maximum movement offset and maximum affected span length under `fixture-movement` in `config.yml`. Defaults are `0.125`, `32` and `64` blocks.

Remove an existing connection to another installation before moving its shared terminal.

Builders need `catenarywizard.use`, `catenarywizard.edit` and `catenarywizard.preview`. Wand movement also requires `catenarywizard.wand`; undo and redo require `catenarywizard.undo`.
