---
title: "Commands and Permissions"
sidebar:
  attrs:
    data-icon: file-text
---

The main command is `/tw`, with `/tunnelwizard` available as an alias. Run route, template and editing commands in-game.

## Command reference

| Command                                 | Result                                                                                                                   |
| --------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| `/tw help`                              | Lists available commands.                                                                                                |
| `/tw wand`                              | Gives you the private TCC selection wand.                                                                                |
| `/tw mode single` or `/tw mode dual`    | Selects a single-track or shared dual-track tunnel.                                                                      |
| `/tw track a` or `/tw track b`          | Chooses the track to edit in the current selection. Track B requires dual mode.                                          |
| `/tw clear`                             | Clears the selected guides and preview.                                                                                  |
| `/tw info`                              | Shows selection, clipboard dimensions, and current settings.                                                             |
| `/tw direction <direction>`             | Sets the source clipboard direction to north, east, south, or west.                                                      |
| `/tw centre <true\|false>`              | Toggles automatic horizontal centring.                                                                                   |
| `/tw offset <axis> <value>`             | Sets a local offset. X is lateral, Y is vertical, and Z shifts the repeating pattern.                                    |
| `/tw air <true\|false>`                 | Toggles clipboard-air excavation.                                                                                        |
| `/tw floortype <blockid>`               | Overrides the floor with a stable full vanilla block or a static Nexo note-block ID such as `nexo:my_floor`.             |
| `/tw floortype clipboard`               | Restores the clipboard floor.                                                                                            |
| `/tw preview [length] [start-distance]` | Privately previews a section. The default length is 10 blocks.                                                           |
| `/tw confirm`                           | Validates and generates the full route using the preview's clipboard snapshot.                                           |
| `/tw cancel`                            | Clears the pending preview.                                                                                              |
| `/tw undo`                              | Undoes the tunnel if it is the latest applied WorldEdit history entry. Ordinary `//undo` uses the same entry.            |
| `/tw reload`                            | Reloads configuration and clears current selections and previews. Available to administrators in game or at the console. |

## Permissions

TunnelWizard permissions are granted to server operators by default. For non-operator builders, grant only the permissions required for their role, together with the relevant WorldEdit or FAWE permissions.

### Permission nodes

| Permission                  | Purpose                                                                     |
| --------------------------- | --------------------------------------------------------------------------- |
| `tunnelwizard.use`          | Access the root command and use the selection wand.                         |
| `tunnelwizard.edit`         | Preview, confirm, or undo a tunnel.                                         |
| `worldedit.clipboard.paste` | Required with `tunnelwizard.edit` for previews, confirmation, and undo.     |
| `worldedit.history.undo`    | Required for `/tw undo` in addition to the edit permissions.                |
| `tunnelwizard.reload`       | Reload the configuration. An in-game caller also needs root command access. |

### Editor permissions and protection

Give builders the editor's normal selection and clipboard-copy permissions for their workflow. TunnelWizard uses the player's editing session, so the editor's masks, limits, and region-protection integrations continue to apply.
