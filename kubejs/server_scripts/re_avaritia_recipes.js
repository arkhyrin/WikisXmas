ServerEvents.recipes(event => {
    event.remove({ output: 'ae2:creative_storage_cell' });

    const { avaritia } = event.recipes;

    avaritia.shaped_table(
        4,
        'ae2:creative_storage_cell',
        [
            "AAAAAAAAA",
            "AKKKKKKKA",
            "AKUUW11KA",
            "AKU3451KA",
            "AK7890bKA",
            "AK1dhkUKA",
            "AK11lUUKA",
            "AKKKKKKKA",
            "AAAAAAAAA"
        ],
        {
            'A': 'avaritia:singularity',
            'K': 'mysticalagradditions:creative_essence',
            'U': 'avaritia:infinity',
            'W': 'draconicevolution:creative_capacitor',
            '1': 'avaritia:neutron',
            '3': 'mysticalagriculture:creative_soulium_dagger',
            '4': 'mekanism:creative_fluid_tank',
            '5': 'pipez:infinity_upgrade',
            '7': 'ae2:creative_energy_cell',
            '8': 'sophisticatedstorage:infinity_upgrade',
            '9': 'ae2:item_cell_housing',
            '0': 'sophisticatedbackpacks:infinity_upgrade',
            'b': Item.of('mekanism:creative_energy_cube[mekanism:side_config={config:{energy:{eject:1b,side:{back:"output",bottom:"output",front:"output",left:"output",right:"output",top:"output"}},items:{side:{back:"input",bottom:"input",front:"output",left:"input",right:"input",top:"input"}}}},mekanism:energy={energy_containers:[L;9223372036854775807L]}]'),
            'd': 'functionalstorage:creative_vending_upgrade',
            'h': 'mekanism:creative_chemical_tank',
            'k': 'mekanism:creative_bin',
            'l': 'draconicevolution:creative_op_capacitor'
        }
    );

    event.remove({ id: 'avaritia:de_creative_capacitor' });

    event.recipes.avaritia.shaped_table(
        4,
        'draconicevolution:creative_capacitor',
        [
            'AAAACAAAA',
            'AEEBCBEEA',
            'AEBFCFBEA',
            'ABFFCFFBA',
            'CCCCDCCCC',
            'ABFFCFFBA',
            'AEBFCFBEA',
            'AEEBCBEEA',
            'AAAACAAAA'
        ],
        {
            'A': 'avaritia:infinity_ingot',
            'B': 'mysticalagradditions:creative_essence',
            'C': 'draconicevolution:reactor_stabilizer',
            'D': 'draconicevolution:reactor_core',
            'E': 'draconicevolution:chaotic_core',
            'F': 'draconicevolution:chaotic_capacitor'
        }
    );

    event.remove({ id: 'avaritia:mek_creative_fluid_tank' });

    event.recipes.avaritia.shaped_table(
        4,
        'mekanism:creative_fluid_tank',
        [
            '         ',
            ' SAADAAS ',
            ' ABBCBBA ',
            ' ABBCBBA ',
            ' ACCICCA ',
            ' ABBCBBA ',
            ' ABBCBBA ',
            ' SAADAAS ',
            '         '
        ],
        {
            'A': 'mekanism:ultimate_fluid_tank',
            'B': 'mysticalagradditions:creative_essence',
            'C': 'allthecompressed:glass_5x',
            'D': 'mekanism_extras:infinite_fluid_tank',
            'I': 'avaritia:infinity_ingot',
            'S': 'avaritia:infinity_catalyst'
        }
    );

    console.log('Hello! The avaritia recipe event has fired!');
});