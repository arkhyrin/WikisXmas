ServerEvents.tags('item', event => {
  event.add('kubejs:construction_wands', [
    'constructionwand:stone_wand',
    'constructionwand:iron_wand',
    'constructionwand:diamond_wand',
    'constructionwand:infinity_wand'
  ])
})
ServerEvents.tags('item', event => {
  event.add('kubejs:all_sinks', [
    'just_sink:sink',
    /^mcwfurnitures:.*kitchen_sink$/,
    /^cookingforblockheads:.*sink$/,
    /^bakery:.*sink$/
  ])
})
ServerEvents.tags('item', event => {
  event.add('kubejs:all_paxels', [
    /^allthemodium:.*paxel$/,
    /^justdirethings:.*paxel$/,
    /^mysticalagradditions:.*paxel$/,
    /^mekanismtools:.*paxel$/
  ])
})
ServerEvents.tags('item', event => {
  const mekanismMachines = {
    smelting_factory: 'minecraft:furnace',
    enriching_factory: 'mekanism:enrichment_chamber',
    crushing_factory: 'mekanism:crusher',
    compressing_factory: 'mekanism:osmium_compressor',
    combining_factory: 'mekanism:combiner',
    purifying_factory: 'mekanism:purification_chamber',
    injecting_factory: 'mekanism:chemical_injection_chamber',
    infusing_factory: 'mekanism:metallurgic_infuser',
    sawing_factory: 'mekanism:precision_sawmill',
    fluid_tank: null,
    chemical_tank: null,
    energy_cube: null,
    bin: null,
    universal_cable: null,
    mechanical_pipe: null,
    pressurized_tube: null,
    logistical_transporter: null,
    thermodynamic_conductor: null,
    induction_cell: null,
    induction_provider: null
  }

  Object.entries(mekanismMachines).forEach(([machine, baseItem]) => {
    const items = [
      new RegExp(`^mekanism:(basic|advanced|elite|ultimate)_${machine}$`),
      new RegExp(`^mekanism_extras:(absolute|supreme|cosmic|infinite)_${machine}$`)
    ]
    if (baseItem) {
      items.unshift(baseItem)
    }
    event.add(`kubejs:mekanism_${machine}`, items)
  })
})