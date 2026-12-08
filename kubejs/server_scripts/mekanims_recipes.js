ServerEvents.recipes(event => {
    event.custom({
        type: 'mekanism:rotary',
        fluid_input: {
            amount: 10,
            fluid: 'dimensionalaltar:fisch_liquid'
        },
        chemical_output: {
            id: 'dimensionalaltar:fisch',
            amount: 1
        },
        chemical_input: {
            amount: 1,
            chemical: 'dimensionalaltar:fisch'
        },
        fluid_output: {
            id: 'dimensionalaltar:fisch_liquid',
            amount: 10
        }
    });

    var dustItems = Ingredient.of('#c:dusts').itemIds.filter(id => String(id) !== 'dimensionalaltar:wiki_dust');

    dustItems.forEach(dustId => {
        event.custom({
            type: 'mekanism:metallurgic_infusing',
            chemical_input: {
                chemical: 'dimensionalaltar:fisch',
                amount: 100
            },
            item_input: {
                item: String(dustId)
            },
            output: {
                id: 'dimensionalaltar:wiki_dust',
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
            item: 'dimensionalaltar:omni_fish'
        },
        output: {
            id: 'dimensionalaltar:fisch_farts',
            amount: 1000
        },
        per_tick_usage: false
    });

    event.custom({
        type: 'mekanism:rotary',
        chemical_input: {
            amount: 1,
            chemical: 'dimensionalaltar:fisch_farts'
        },
        chemical_output: {
            amount: 1,
            id: 'dimensionalaltar:fisch_farts'
        },
        fluid_input: {
            amount: 1,
            fluid: 'dimensionalaltar:fisch_liquid'
        },
        fluid_output: {
            amount: 1,
            id: 'dimensionalaltar:fisch_liquid'
        }
    });
});