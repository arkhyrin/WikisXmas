ServerEvents.generateData('after_mods', event => {
  event.json('minecraft:loot_table/gameplay/fishing/fish', {
    type: 'minecraft:fishing',
    pools: [
      {
        rolls: 1,
        entries: [
          { type: 'minecraft:item', name: 'minecraft:cod', weight: 60 },
          { type: 'minecraft:item', name: 'minecraft:salmon', weight: 25 },
          { type: 'minecraft:item', name: 'minecraft:tropical_fish', weight: 2 },
          { type: 'minecraft:item', name: 'minecraft:pufferfish', weight: 13 },
          { type: 'minecraft:item', name: 'dimensionalaltar:fisch', weight: 15 }
        ]
      }
    ]
  });
});
