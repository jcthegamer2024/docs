---
title: "Model Calibration"
sidebar:
  attrs:
    data-icon: file-text
---

Profiles are stored in profiles.yml. Startup removes recognised obsolete keys, duplicate styles and unused stock examples, retaining custom settings and backing up changed YAML to config-backups/. Saved networks and undo snapshots retain settings.

Native item component keys resolve to assets//items/.json, which can reference geometry under models/. Geometry paths alone are insufficient. Paper uses ItemMeta.setItemModel.

* Axes: +X east, +Y up, +Z south. Track-relative left is (tangent.z, 0, -tangent.x).
* Attachments, pivot and bounds use effective ItemDisplay-local blocks. Centred element coordinates start at (coordinate - 8)/16, then account for display transforms and orientation. Validate in-game.
* With positive scale, end-start must point along signed axis and scaled length equal native-length. Cross-sectional scale stays fixed.
* length-scale: 2.0 doubles baseline length along the declared axis without changing calibrated native-length or attachments. Adjust spacing and curve limits.
* rotation-correction uses XYZ Euler degrees; endpoint constraints preserve roll. Wire translation solves from start and checks the second endpoint.
* Set display-width/height or explicit bounds.min/max. Shadows should normally be zero.
* Use combined-wire or wire-mode: SEPARATE with contact-wire, optional messenger-wire and dropper. Set droppers-per-span and messenger-sag. Sag uses four segments requiring suitable variants.
* Fixture roles: wire-holder, support-arm, left/right variants, mast, portal-support, tunnel-support, end-support and tensioning. Fixed fixtures use start as mount. support-compatibility lists compatible arm variants; empty permits any.
* Adjustable arms use supports.allow-support-scaling, minimum-arm-scale and maximum-arm-scale. Start at mast end, end at wire fixing. Fixed arms start at wire fixing. Configure heights.support-arm, arm-offset, arm-vertical-offset, mast-side, mast-offset, mast-yaw, heights.mast-base and optional ground-detection.
* TRACK\_CENTRELINE adds offsets; CONTACT\_WIRE uses node elevation; SUPPORT\_ATTACHMENT applies the contact/arm height difference.

#### Calibration tools

Run `/cw model test standard combined-wire wire-2000` for a private native reference. White origin, red/green/blue axes, lime/yellow endpoints, magenta longitudinal axis and cyan support attachment.

Use `/cw model calibrate <profile> <role> [variant]`, then set native-length, axis, scale, pivot, rotation-correction, translation, attachment-points.start/end/support, transform-mode or length-scale. Related fields can be set in any order; preview refreshes when consistent.

`/cw model calibrate show uphill 2` checks seams. Other scenarios: native, compressed, stretched, diagonal, downhill. Save with `/cw model calibrate save`; clear with `/cw model clear`.

#### Pack discovery

Put ZIP or unpacked pack in plugins/CatenaryWizard/resourcepacks/. Run `/cw model scan <pack> [keyword...]`. Reports item keys, geometry, parents, transforms and estimated bounds. Estimates are before transforms, not calibrated endpoints. Scanner uses file and byte limits and does not inspect client-side packs.
