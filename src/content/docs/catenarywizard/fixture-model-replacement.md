---
title: "Fixture Model Replacement"
sidebar:
  attrs:
    data-icon: file-text
---

:::note
Available in CatenaryWizard 0.7-BETA.
:::

Replace an individual pole, mount, arm or overhead holder without changing other fixtures in the same installation. This works with single-track and dual-track networks.

#### Replace a model

1. Aim at the pole, holder or component and run `/cw select fixture`. Alternatively, sneak-punch while holding your own editor map. When the map is in your offhand, leave your main hand empty.
2. Type `/cw replace fixture` and press **Tab** for compatible models.
3. Run `/cw replace fixture <model>` and inspect the temporary replacement.
4. Run `/cw replace fixture confirm` to save, or `/cw replace fixture cancel` to discard the preview.

For example, with a configured model named `lattice`:

```
/cw select fixture
/cw replace fixture lattice
/cw replace fixture confirm
```

Choose the exact pole, mount or arm when an assembly has separate displays. Selecting a one-piece shared holder replaces that display and preserves both wire attachments.

#### Switch an overhead holder to a ground pole

Available in CatenaryWizard 0.8-BETA for single-track installations.

1. Aim at the overhead holder and run `/cw select fixture`, or sneak-punch while holding your editor map.
2. Run `/cw support style selected pole` to preview a ground pole at the selected support.
3. Run `/cw confirm` to save the change.

To switch back to the configured overhead assembly, select the fixture, run `/cw support style selected overhead` and confirm with `/cw confirm`.

#### Restore the generated model

Run `/cw replace fixture default` and then `/cw replace fixture confirm`. This removes the individual model override but keeps any saved position override.

Confirmed edits support `/cw undo` and `/cw redo` and survive reload, restart and repair. Regeneration reapplies an override when the original fixture matches uniquely. If the layout changes, an override may remain inactive until its fixture is generated again.

#### Compatible models and permissions

Configure alternative models for the component's role in `profiles.yml`. Models must fit calibrated attachment and mounting points within their scale limits.

Tab completion can also offer variants from other profiles as `<profile>/<role>/<variant>`. A variant named `default` appears as `<role>/default`, because the bare `default` resets the override.

Builders need `catenarywizard.use`, `catenarywizard.edit` and `catenarywizard.preview`. Undo and redo require `catenarywizard.undo`.
