import { world, system, ItemStack } from "@minecraft/server";

// Bonus pool of common vanilla items
const BONUS_ITEMS = [
  "minecraft:diamond",
  "minecraft:emerald",
  "minecraft:gold_ingot",
  "minecraft:iron_ingot",
  "minecraft:coal",
  "minecraft:bread",
  "minecraft:apple",
  "minecraft:stick",
  "minecraft:arrow",
  "minecraft:gunpowder",
  "minecraft:blaze_rod",
  "minecraft:ender_pearl",
  "minecraft:netherite_scrap",
  "minecraft:lapis_lazuli",
  "minecraft:book",
  "minecraft:tnt"
];

function randomBonusId() {
  return BONUS_ITEMS[Math.floor(Math.random() * BONUS_ITEMS.length)];
}

function safeSpawn(player, itemId, amount) {
  try {
    player.dimension.spawnItem(new ItemStack(itemId, amount), player.location);
    return true;
  } catch (e) {
    // Some block ids have no matching item (e.g. water, air-like blocks)
    return false;
  }
}

world.afterEvents.playerBreakBlock.subscribe((event) => {
  const player = event.player;
  if (!player || player.typeId !== "minecraft:player") return;

  const blockId = event.brokenBlockPermutation.type.id;
  const location = event.block.location;

  system.run(() => {
    // 1. Give the item of the block that was broken
    const gaveSelf = safeSpawn(player, blockId, 1);
    if (!gaveSelf) {
      player.sendMessage(`Could not give an item for ${blockId}.`);
    }

    // 2. Give one random bonus item
    const bonusId = randomBonusId();
    if (safeSpawn(player, bonusId, 1)) {
      player.sendMessage(`Bonus: ${bonusId.replace("minecraft:", "").replace(/_/g, " ")}!`);
    }
  });
});
