---
title: "Installation"
sidebar:
  attrs:
    data-icon: file-text
---

1. Use **Paper 26.3** and **Java 25**. Copy `CatenaryWizard-0.7-BETA.jar` into the server's `plugins/` folder and start the server.
2. Serve a client resource pack containing the wire and mast models used by your configured profiles. Calibrate your models as described in Model Calibration.
3. Operators can use the plugin by default. Grant the appropriate permissions to builders.

On first startup, Paper downloads the SQLite library if absent from its cache. When upgrading, existing configurations and saved installations retain their settings. Merge new profiles into `plugins/CatenaryWizard/profiles.yml` and run `/cw reload` if needed.

TC-Coasters, TrainCarts and BKCommonLib are optional for automatic track alignment. BKCommonLib is required for the handheld editor map.
