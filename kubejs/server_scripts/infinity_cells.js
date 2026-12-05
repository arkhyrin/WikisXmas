ServerEvents.recipes(event => {
    event.remove({
        output: 'extendedae:infinity_cobblestone_cell'
    })
    event.remove({
        output: 'extendedae:infinity_water_cell'
    })

    event.shaped('extendedae:infinity_cobblestone_cell', [
        'QSQ',
        'SCS',
        'DDD'
    ], {
        Q: 'ae2:quartz_glass',
        S: 'allthecompressed:cobblestone_6x',
        C: 'megacells:cell_component_1m',
        D: 'minecraft:diamond'
    })

    event.shaped('extendedae:infinity_water_cell', [
        'QSQ',
        'SCS',
        'DDD'
    ], {
        Q: 'ae2:quartz_glass',
        S: 'minecraft:water_bucket',
        C: 'megacells:cell_component_1m',
        D: 'minecraft:diamond'
    })

    event.shaped('extendedae:lava_cell', [
        'QSQ',
        'SCS',
        'DDD'
    ], {
        Q: 'ae2:quartz_glass',
        S: 'minecraft:lava_bucket',
        C: 'megacells:cell_component_1m',
        D: 'minecraft:netherite_ingot'
    })

    event.shaped('extendedae:sand_cell', [
        'QSQ',
        'SCS',
        'UDV'
    ], {
        Q: 'ae2:quartz_glass',
        S: 'allthecompressed:sand_5x',
        C: 'megacells:cell_component_256m',
        U: 'allthemodium:allthemodium_ingot',
        D: 'allthemodium:unobtainium_ingot',
        V: 'allthemodium:vibranium_ingot'
    })

    event.shaped('extendedae:gravel_cell', [
        'QSQ',
        'SCS',
        'UDV'
    ], {
        Q: 'ae2:quartz_glass',
        S: 'allthecompressed:gravel_5x',
        C: 'megacells:cell_component_256m',
        U: 'allthemodium:allthemodium_ingot',
        D: 'allthemodium:unobtainium_ingot',
        V: 'allthemodium:vibranium_ingot'
    })
})
