---
title: Adding Wire and Pole Models
description: Register custom resource-pack models as wire and support variants in CatenaryWizard.
sidebar:
  attrs:
    data-icon: file-text
---

CatenaryWizard can use your own resource-pack models for overhead wires, poles, cantilevers and other fixtures. Register them in `plugins/CatenaryWizard/profiles.yml`.

## Prepare your resource pack

Create and texture your models in a tool such as Blockbench. Make sure the server distributes the updated resource pack to players.

For modern item models, create an item definition under `assets/<namespace>/items/`. For example, `myrail:wire/custom` resolves to `assets/myrail/items/wire/custom.json`:

```json
{
  "model": {
    "type": "minecraft:model",
    "model": "myrail:item/wire/custom"
  }
}
```

The referenced geometry is stored at `assets/myrail/models/item/wire/custom.json`. Alternatively, use the material and numeric `custom-model-data` mapping already defined by your pack.

## Add a wire variant

Back up `profiles.yml`. Find your chosen profile under `profiles`, then its `models.combined-wire.variants` section. Add a uniquely named entry alongside the existing variants.

The following example uses the calibrated dimensions of the bundled 22-block wire. It is suitable only for a replacement model with the same effective geometry and display transform.

```yaml
profiles:
  standard:
    models:
      combined-wire:
        variants:
          custom-wire:
            material: RED_DYE
            item-model: "myrail:wire/custom"
            native-length: 22.0
            axis: NEGATIVE_Z
            transform-mode: HEAD
            scale:
              x: 1.0
              y: 1.0
              z: 2.0
            bounds:
              min: [-0.05, 5.65, -11.04]
              max: [0.05, 6.92, 0.04]
            attachment-points:
              start: [0, 5.696875, 0]
              end: [0, 5.696875, -11]
```

:::caution
Merge this example into your existing profile; do not replace the entire file or create duplicate YAML keys. The model ID is illustrative. Replace it with your own item definition and calibrate the dimensions for your actual model.
:::

For a different native span, measure the endpoints in effective ItemDisplay-local blocks. The endpoint difference must follow the signed axis, and its length multiplied by the base scale along that axis must equal `native-length`.

Use `length-scale` to change the baseline span without changing calibrated endpoints. For example, `length-scale: 0.5` gives a calibrated 22-block wire an 11-block baseline. Adjust profile spacing and curve limits to match.

For separate contact and messenger wires, use the corresponding roles in a profile configured with `wire-mode: SEPARATE`.

## Add a pole or cantilever variant

Choose the role that matches the geometry. The bundled single-track pole and cantilever are one integrated model under `support-arm`; shared dual-track poles use `dual-mast`. Separate upright poles use `mast` in profiles designed for separate fixtures.

For a new integrated single-track pole, retain the existing support-arm model as a default and add your new model as a named variant under that role. Copy the calibrated settings from a compatible existing model as a starting point.

```yaml
profiles:
  standard:
    models:
      support-arm:
        enabled: true
        variants:
          lattice:
            material: RED_DYE
            item-model: "myrail:poles/lattice"
            native-length: 3.12890625
            axis: POSITIVE_X
            transform-mode: HEAD
            bounds:
              min: [-3.56, -0.71, -0.44]
              max: [0.08, 7.04, 0.44]
            attachment-points:
              start: [-3.1165625, 5.709375, 0.00125]
              end: [0.01234375, 5.709375, 0.00125]
```

These dimensions are copied from the bundled integrated support arm, not measured from a lattice model. Preserve your existing role settings and variants when merging. For adjustable arms, start is the mast-side mounting point and end is the wire-side fixing. Fixed fixtures use their start as the mounting point. Configure the correct role, offsets and scale limits for your design.

If you supply a simplified LOD model, configure its own item model and calibrated reference point so it remains aligned with the detailed model. Do not reuse an unrelated pole's LOD geometry.

## Reload and calibrate

Run:

```text
/cw reload
/cw model test standard combined-wire custom-wire
/cw model calibrate standard combined-wire custom-wire
```

Use the calibration markers to check both wire endpoints, the longitudinal axis and any support attachment. Adjust the fields described in [Model Calibration](../model-calibration/), then save with `/cw model calibrate save`.

Test your pole with `/cw model test standard support-arm lattice`. Check its base, mounting point, wire attachment and orientation. Use the corresponding calibration session if adjustments are needed.

For pack discovery, place a ZIP or unpacked pack under `plugins/CatenaryWizard/resourcepacks/` and run `/cw model scan <pack>`. The report helps locate item definitions and geometry but does not replace in-game calibration.

## Use your new models

Select your profile with `/cw profile select standard` and preview a route using `/cw preview models`. Wire variants are considered by the span planner according to their calibrated lengths and profile constraints.

To replace an individual compatible pole on an existing installation:

```text
/cw select fixture
/cw replace fixture lattice
/cw replace fixture confirm
```

Use tab completion to check available compatible variants. See [Fixture Model Replacement](../fixture-model-replacement/) for selection, cancellation and restoring the default.

Before using the new models on a large installation, preview straight, curved and sloped sections. Check wire seams, pole mounting, clipping and any LOD transitions. Existing installations retain saved profile settings, so reloading alone does not necessarily change their models.
