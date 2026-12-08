LootJS.modifiers(event => {
  event.addTableModifier(
    LootType.CHEST,
    LootType.ARCHAEOLOGY,
    LootType.FISHING,
    LootType.GIFT,
    LootType.BLOCK
  ).removeLoot('cataclysm:necklace_of_the_desert')
})
