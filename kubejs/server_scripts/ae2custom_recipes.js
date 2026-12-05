ServerEvents.recipes(event => {
    event.custom({
        type: 'advanced_ae:reaction',
        input_energy: 200000,
        input_fluid: {
            amount: 1,
            ingredient: {
                fluid: 'minecraft:lava'
            }
        },
        input_items: [
            {
                amount: 32,
                ingredient: {
                    item: 'minecraft:obsidian'
                }
            },
            {
                amount: 32,
                ingredient: {
                    item: 'minecraft:redstone'
                }
            }
        ],
        output: {
            '#': 32,
            '#t': 'ae2:i',
            id: 'fluxnetworks:flux_dust'
        }
    }).id('kubejs:reaction/flux_dust')
})
