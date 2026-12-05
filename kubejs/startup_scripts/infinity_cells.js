StartupEvents.registry('item', event => {
    event.create('extendedae:sand_cell', 'custom_infinity_cell')
        .texture('kubejs:item/sand_cell')
        .itemType('minecraft:sand')
        .cellModel('kubejs:block/drive/sand_cell')

    event.create('extendedae:gravel_cell', 'custom_infinity_cell')
        .texture('kubejs:item/gravel_cell')
        .itemType('minecraft:gravel')
        .cellModel('kubejs:block/drive/gravel_cell')

    event.create('extendedae:lava_cell', 'custom_infinity_cell')
        .texture('kubejs:item/lava_cell')
        .fluidType('minecraft:lava')
        .cellModel('kubejs:block/drive/lava_cell')
})
