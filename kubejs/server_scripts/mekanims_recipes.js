ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:rotary',
        fluid_input: {
            amount: 10,
            fluid: 'kubejs:fisch_liquid'
        },
        chemical_output: {
            id: 'kubejs:fisch',
            amount: 1
        },
        chemical_input: {
            amount: 1,
            chemical: 'kubejs:fisch'
        },
        fluid_output: {
            id: 'kubejs:fisch_liquid',
            amount: 10
        }
    });

    var dustItems = Ingredient.of('#c:dusts').itemIds.filter(id => String(id) !== 'kubejs:wiki_dust');

    dustItems.forEach(dustId => {
        event.custom({
            type: 'mekanism:metallurgic_infusing',
            chemical_input: {
                chemical: 'kubejs:fisch',
                amount: 100
            },
            item_input: {
                item: String(dustId)
            },
            output: {
                id: 'kubejs:wiki_dust',
                count: 1
            },
            per_tick_usage: false
        });
    });

    event.custom({
        type: 'mekanism:dissolution',
        chemical_input: {
            amount: 1000,
            chemical: 'mekanism_extras:polonium-208'
        },
        item_input: {
            item: 'kubejs:omni_fish'
        },
        output: {
            id: 'kubejs:fisch_farts',
            amount: 1000
        },
        per_tick_usage: false
    });

    event.custom({
        type: 'mekanism:rotary',
        chemical_input: {
            amount: 1,
            chemical: 'kubejs:fisch_farts'
        },
        chemical_output: {
            amount: 1,
            id: 'kubejs:fisch_farts'
        },
        fluid_input: {
            amount: 1,
            fluid: 'kubejs:fisch_liquid'
        },
        fluid_output: {
            amount: 1,
            id: 'kubejs:fisch_liquid'
        }
    });
});