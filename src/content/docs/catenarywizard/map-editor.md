---
title: "Map Editor"
sidebar:
  attrs:
    data-icon: file-text
---

Run `/cw map` with BKCommonLib installed. Hold the map in your main hand. W/A/S/D focuses buttons, Jump activates and Shift goes back. Focus, activation and Back play quiet sounds. Switch to the wand to select guides or hold the map in the offhand to watch status.

* **Route:** wand, alignment, trace and left/right captures.
* **Kit:** profile, support style, spacing and wire height. More settings includes placement mode, pole side and stagger for single track.
* **Check:** top-down diagram, geometry warnings, Layout particles and Models preview.
* **Place:** prepare, review counts and explicitly Confirm.
* **Connect:** select existing terminals and preview an independent transition.

The map shares command permissions and session state. It uses BKCommonLib 2.0.6 as an optional runtime UI dependency. The editor refreshes only while held; permanent displays and stored networks are independent of BKCommonLib.
