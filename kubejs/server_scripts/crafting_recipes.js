ServerEvents.recipes(event => {
    event.shapeless(
        'dimensionalaltar:fisch_wiki',
        ['ae2:creative_storage_cell']
    )

    event.shaped('dimensionalaltar:wiki_tnt', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'dimensionalaltar:wiki_dust',
        B: 'allthecompressed:sand_5x',
        C: 'mysticalagradditions:creative_essence'
    })

    event.shapeless(
        'ae2:creative_storage_cell',
        ['dimensionalaltar:fisch_wiki']
    )

    event.shaped('dimensionalaltar:omni_fish', [
        'ABC',
        'FED',
        'GHI'
    ], {
        A: 'minecraft:salmon',
        B: 'minecraft:cod',
        C: 'minecraft:pufferfish',
        F: 'minecraft:tropical_fish',
        E: 'dimensionalaltar:fisch',
        D: 'cataclysm:lionfish',
        G: 'benssharks:raw_pilot_fish',
        H: 'benssharks:krill_item',
        I: 'benssharks:cookiecutter_shark_live'
    })
    event.shaped('6x benssharks:raw_pilot_fish', [
        'AAA',
        'A A',
        '   '
    ], {
        A: 'mysticalagriculture:fish_essence'
    })

    event.shaped('6x cataclysm:lionfish', [
        ' A ',
        'AAA',
        ' A '
    ], {
        A: 'mysticalagriculture:fish_essence'
    })

    event.shaped('12x benssharks:krill_item', [
        'A A',
        '   ',
        'A A'
    ], {
        A: 'mysticalagriculture:fish_essence'
    })

    event.shaped('benssharks:cookiecutter_shark_live', [
        'AAA',
        'AAA',
        'AAA'
    ], {
        A: 'mysticalagriculture:fish_essence'
    })
    event.shaped('6x dimensionalaltar:fisch', [
        'A  ',
        ' A ',
        '  A'
    ], {
        A: 'mysticalagriculture:fish_essence'
    })
    event.remove({ output: 'allthemodium:teleport_pad' })
    
    event.shaped('allthemodium:teleport_pad', [
    'ANA',
    'NEN',
    'ANA'
  ], {
    N: 'minecraft:diamond',
    E: 'minecraft:ender_pearl',
    A: 'minecraft:emerald'
  })
})