---
title: "Commands and Permissions"
sidebar:
  attrs:
    data-icon: file-text
---

Aliases: `/catenarywizard`, `/cw` and `/catenary`. Indices start at 1. Use UUIDs from `/cw networks` for shared names or names containing spaces.

| Area             | Commands after `/cw`                                                                                                                                                                                                                                                                             |
| ---------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Selection        | `wand`, `pos add [x y z]`, `pos remove`, `pos move`, `pos insert`, `pos anchor`, `pos unanchor`, `pos select`, `pos list`, `reverse`, `clear`                                                                                                                                                    |
| Placement        | `preview [models]`, `generate [name]`, `confirm`, `cancel`, `undo`, `redo`                                                                                                                                                                                                                       |
| Settings         | `profile list`, `profile select`, `spacing`, `stagger`, `height`, `mode`, `supports`, `path`, `reference`                                                                                                                                                                                        |
| Support editing  | `support list`, `support inspect`, `support move`, `support position`, `support add`, `support remove`, `support lock`, `support unlock`, `support stagger`, `support magnitude`, `support variant`, `support reset [index]`                                                                     |
| Fixture editing  | `select fixture [network]`, `highlight fixture`, `delete fixture`, `delete fixture confirm`, `flip`, `flip confirm`, `replace fixture <model>`, `replace fixture default`, `replace fixture confirm`, `replace fixture cancel`, `support style selected pole`, `support style selected overhead` |
| Fixture movement | `move fixture`, `move fixture axis`, `move fixture snap`, `move fixture offset`, `move fixture position`, `move fixture reset`, `move fixture confirm`, `move fixture cancel`                                                                                                                    |
| Networks         | `inspect [network]`, `networks`, `select`, `edit`, `regenerate`, `extend`, `connect`, `delete [network]`, `delete confirm`, `repair`, `rename`                                                                                                                                                   |
| Models           | `model list`, `model test [variant]`, `model calibrate [variant]`, `model calibrate set`, `model calibrate show`, `model calibrate save`, `model scan`, `model clear`                                                                                                                            |
| Administration   | `help`, `stats`, `reload`, `debug`                                                                                                                                                                                                                                                               |

Guide markers use sea lanterns and ochre froglights for anchors. Use `selected` instead of index for position move/remove/anchor/unanchor. Cancel hides markers.

In 0.8-BETA, select a fixture on a single-track installation, run `support style selected pole` or `support style selected overhead`, then use `/cw confirm` to save the preview.

For fixture-specific command arguments and workflows, see [Fixture Model Replacement](../fixture-model-replacement/) and [Fixture Movement](../fixture-movement/).

Debug requires admin, logs builder actions, geometry, TCC follow, journals, placement, recovery and LOD. Starts off after restart and persists through reload; debug alone toggles. Can be verbose.

#### Permissions

| Permission                | Access                                                     |
| ------------------------- | ---------------------------------------------------------- |
| `catenarywizard.use`      | Base command, selections, settings, owned networks         |
| `catenarywizard.wand`     | Wand and interactive fixture movement                      |
| `catenarywizard.preview`  | Previews, including fixture replacement and movement       |
| `catenarywizard.generate` | Prepare and confirm                                        |
| `catenarywizard.edit`     | Replace and move fixtures; extend, connect, repair, rename |
| `catenarywizard.delete`   | Delete accessible network                                  |
| `catenarywizard.undo`     | Own undo/redo, including confirmed fixture edits           |
| `catenarywizard.model`    | List, test, calibrate                                      |
| `catenarywizard.admin`    | Reload, stats, all networks, scanning, calibration saves   |

Default: operators. Grant base permission plus required capabilities.
