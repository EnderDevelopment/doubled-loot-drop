# Doubled Loot Drop

Doubled Loot Drop is a Minecraft Bedrock Edition behavior pack add-on that doubles your mining rewards: every time a player breaks a block, the block's own item is spawned at the player's position and one random bonus item from a curated vanilla loot pool (diamond, emerald, gold ingot, iron ingot, coal, bread, apple, stick, arrow, gunpowder, blaze rod, ender pearl, netherite scrap, lapis lazuli, book, TNT) is also given, with a chat message announcing the bonus. It is implemented as a lightweight JavaScript behavior pack using the Minecraft Script API (@minecraft/server), works in survival and creative worlds, and requires no resource pack.

## Install

1. Download the project folder containing `LuckyBlockBreak_BP`.
2. If needed, compress the `LuckyBlockBreak_BP` folder and rename it with a `.mcaddon` (or `.mcpack`) extension.
3. Open the resulting file on a device running Minecraft Bedrock Edition (Windows, Android, iOS). Minecraft imports the pack automatically.
4. Create or edit a world, go to the Behavior Packs section, and activate "Lucky Block Break". No resource pack is needed.
5. If prompted in the world settings, enable the Script API / experimental toggle so the script module can run.

## Use

1. Load a world with the pack enabled.
2. Break any block, for example stone, dirt, or a tree.
3. You receive the item of the block you broke, spawned at your location.
4. You also receive one random bonus item from the bonus pool, and a chat message tells you which bonus item you got (for example "Bonus: ender pearl!").
5. To customize the rewards, open `LuckyBlockBreak_BP/scripts/main.js` and edit the `BONUS_ITEMS` list to add or remove items from the pool.

## Notes

- Blocks that have no matching item form (such as water or fire) cannot be given as an item; the player receives a chat note instead.
- In-game behavior could not be verified inside the game from here.

---

More Minecraft Bedrock add-on projects by EnderDevelopment: https://github.com/EnderDevelopment

Project page: https://dash.enderdevelopment.com/community/ca5d125b-fca2-4298-b59e-199e8394347b?utm_source=github&utm_medium=readme&utm_campaign=auto_publish&utm_content=ca5d125b-fca2-4298-b59e-199e8394347b
