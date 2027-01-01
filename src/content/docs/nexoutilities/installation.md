---
title: "Installation"
sidebar:
  attrs:
    data-icon: file-text
---

1. Install Nexo on your Paper server.
2. With the server stopped, download the NexoUtilities release JAR from [Modrinth](https://modrinth.com/plugin/nexoutilities) and place it in your server's `plugins/` folder.
3. Start the server to generate `plugins/NexoUtilities/config.yml`.
4. Enable the desired [modules](../configuration/) and run `/nexoutils reloadconfig`. For [slab hitboxes](../furniture-block-hitboxes/), choose your resource pack settings before enabling the module.

Run `/version NexoUtilities` to check the installed version and author (JC).

## Compatibility

Use Paper 1.21.10 or newer with a compatible Nexo version and the Java version required by your server. BetterModel is required only for the BetterModel furniture module. The optional [Carpentry Model Overrides](../carpentry-model-overrides/) module requires Carpentry with the relevant block type enabled.

NexoUtilities 1.4 has limited server-side compatibility verification on Paper 26.4 alpha build 61 with Nexo 1.31. Client-side gameplay compatibility has not been verified for this combination.

BetterModel 3.8.0 fails to start on that 26.4 build. Leave the BetterModel furniture module disabled on that pairing. The module was tested separately on Paper 26.3 with Nexo 1.31 and BetterModel 3.8.0.
