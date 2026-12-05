ServerEvents.recipes(event => {
    event.remove({
        output: 'mysticalagriculture:allthemodium_seeds'
    })
    event.remove({
        output: 'mysticalagriculture:vibranium_seeds'
    })
    event.remove({
        output: 'mysticalagriculture:unobtainium_seeds'
    })

    event.custom({
        type: 'mysticalagriculture:infusion',
        input: {
            item: 'mysticalagriculture:prosperity_seed_base'
        },
        ingredients: [
            { item: 'allthemodium:allthemodium_block' },
            { item: 'mysticalagradditions:insanium_essence' },
            { item: 'allthemodium:allthemodium_block' },
            { item: 'mysticalagradditions:insanium_essence' },
            { item: 'allthemodium:allthemodium_block' },
            { item: 'mysticalagradditions:insanium_essence' },
            { item: 'allthemodium:allthemodium_block' },
            { item: 'mysticalagradditions:insanium_essence' }
        ],
        result: {
            id: 'mysticalagriculture:allthemodium_seeds'
        }
    })

    event.custom({
        type: 'mysticalagriculture:infusion',
        input: {
            item: 'mysticalagriculture:prosperity_seed_base'
        },
        ingredients: [
            { item: 'allthemodium:vibranium_block' },
            { item: 'mysticalagradditions:insanium_essence' },
            { item: 'allthemodium:vibranium_block' },
            { item: 'mysticalagradditions:insanium_essence' },
            { item: 'allthemodium:vibranium_block' },
            { item: 'mysticalagradditions:insanium_essence' },
            { item: 'allthemodium:vibranium_block' },
            { item: 'mysticalagradditions:insanium_essence' }
        ],
        result: {
            id: 'mysticalagriculture:vibranium_seeds'
        }
    })

    event.custom({
        type: 'mysticalagriculture:infusion',
        input: {
            item: 'mysticalagriculture:prosperity_seed_base'
        },
        ingredients: [
            { item: 'allthemodium:unobtainium_block' },
            { item: 'mysticalagradditions:insanium_essence' },
            { item: 'allthemodium:unobtainium_block' },
            { item: 'mysticalagradditions:insanium_essence' },
            { item: 'allthemodium:unobtainium_block' },
            { item: 'mysticalagradditions:insanium_essence' },
            { item: 'allthemodium:unobtainium_block' },
            { item: 'mysticalagradditions:insanium_essence' }
        ],
        result: {
            id: 'mysticalagriculture:unobtainium_seeds'
        }
    })

    event.shapeless('allthemodium:unobtainium_nugget', [
        'mysticalagriculture:unobtainium_essence',
        'mysticalagriculture:unobtainium_essence',
        'mysticalagriculture:unobtainium_essence',
        'mysticalagriculture:unobtainium_essence',
        'mysticalagriculture:unobtainium_essence',
        'mysticalagriculture:unobtainium_essence',
        'mysticalagriculture:unobtainium_essence',
        'mysticalagriculture:unobtainium_essence',
        'mysticalagriculture:unobtainium_essence'
    ])
    event.shapeless('allthemodium:vibranium_nugget', [
        'mysticalagriculture:vibranium_essence',
        'mysticalagriculture:vibranium_essence',
        'mysticalagriculture:vibranium_essence',        
        'mysticalagriculture:vibranium_essence',
        'mysticalagriculture:vibranium_essence',
        'mysticalagriculture:vibranium_essence',        
        'mysticalagriculture:vibranium_essence',
        'mysticalagriculture:vibranium_essence',
        'mysticalagriculture:vibranium_essence'
    ])
    event.shapeless('allthemodium:allthemodium_nugget', [
        'mysticalagriculture:allthemodium_essence',
        'mysticalagriculture:allthemodium_essence',
        'mysticalagriculture:allthemodium_essence',
        'mysticalagriculture:allthemodium_essence',
        'mysticalagriculture:allthemodium_essence',
        'mysticalagriculture:allthemodium_essence',
        'mysticalagriculture:allthemodium_essence',
        'mysticalagriculture:allthemodium_essence',
        'mysticalagriculture:allthemodium_essence'
    ])

    event.shapeless('extendedae:entro_dust', [
        'mysticalagriculture:entro_essence',
        'mysticalagriculture:entro_essence',
        'mysticalagriculture:entro_essence'
    ])
})