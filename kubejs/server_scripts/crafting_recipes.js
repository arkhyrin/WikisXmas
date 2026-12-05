ServerEvents.recipes(event => {
    event.shapeless(
        'kubejs:fisch_wiki',
        ['ae2:creative_storage_cell']
    )

    event.shaped('kubejs:wiki_tnt', [
        'ABA',
        'BCB',
        'ABA'
    ], {
        A: 'kubejs:wiki_dust',
        B: 'allthecompressed:sand_5x',
        C: 'mysticalagradditions:creative_essence'
    })

    event.shapeless(
        'ae2:creative_storage_cell',
        ['kubejs:fisch_wiki']
    )

    event.shaped('kubejs:omni_fish', [
        'ABC',
        'FED',
        'GHI'
    ], {
        A: 'minecraft:salmon',
        B: 'minecraft:cod',
        C: 'minecraft:pufferfish',
        F: 'minecraft:tropical_fish',
        E: 'kubejs:fisch',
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
    event.shaped('6x kubejs:fisch', [
        'A  ',
        ' A ',
        '  A'
    ], {
        A: 'mysticalagriculture:fish_essence'
    })

})