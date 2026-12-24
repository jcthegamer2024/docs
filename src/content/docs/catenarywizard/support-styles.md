---
title: "Support Styles"
sidebar:
  attrs:
    data-icon: file-text
---

Use `/cw poles <left|right|alternating|both|profile>` relative to guide order. Requires full\_catenary and enabled mast. Profile resets to supports.mast-side.

Use `/cw support-style list`, `/cw support-style overhead`, or `/cw support style <index> <pole|overhead|default>` after preview. Define styles in profile support-styles with mount-role, hanger-role and holder-role under models. Offsets are \[left, up, forward]. Mount starts at contact elevation; mount-follows-stagger centres it above staggered wire. Holder follows wire. Set minimum-hanger-scale and maximum-hanger-scale.

#### Switching individual supports

In 0.8-BETA, select an existing fixture on a single-track installation with `/cw select fixture`. Run `/cw support style selected pole` to preview a ground pole, or `/cw support style selected overhead` to preview the configured overhead assembly. Use `/cw confirm` to save. See [Fixture Model Replacement](../fixture-model-replacement/) for the complete workflow.

#### Block-built gantries

Provide compatible overhead holder models in your resource pack and configure their roles. Build beams yourself. Select overhead style for single or dual track; gantry is an alias when the updated profile is installed. Map Kit or Kit → More settings exposes the style. Auto chooses single or dual holder.

Each holder display contains arm, vertical post and beam plate. The planner chooses post height in eighth-block steps to fit within a sixteenth of beam underside. Cyan dots show attachment points. Post X/Z and wire contacts remain fixed. Detailed and LOD models share height; default LOD distance is five blocks. Confirm to test LOD, as previews use detailed models.
