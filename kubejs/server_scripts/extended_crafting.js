ServerEvents.recipes(event => {
  event.custom({
    type: 'extendedcrafting:shaped_table',
    pattern: [
      'AAAAA',
      'ABCBA',
      'ADEFA',
      'AGHIA',
      'AAAAA'
    ],
    key: {
      A: { item: 'ae2:white_lumen_paint_ball' },
      B: { item: 'avaritia:neutron_nugget' },
      C: { item: 'trashcans:liquid_trash_can' },
      D: { item: 'sophisticatedstorage:void_upgrade' },
      E: { item: 'avaritia:eternal_singularity' },
      F: { item: 'sophisticatedbackpacks:void_upgrade' },
      G: { item: 'trashcans:energy_trash_can' },
      H: { item: 'cataclysm:abyss_eye' },
      I: { item: 'trashcans:item_trash_can' }
    },
    result: {
      id: 'avaritia:singularity',
      count: 1
    }
  })
   event.custom({
    type: 'extendedcrafting:shaped_table',
    pattern: [
      'AAAAAAAAA',
      'ABBBBBBBA',
      'ABCCCCCBA',
      'ABCDDDCBA',
      'ABCDEDCBA',
      'ABCDDDCBA',
      'ABCCCCCBA',
      'ABBBBBBBA',
      'AAAAAAAAA'
    ],
    key: {
      A: { item: 'irons_spellbooks:arcane_essence' },
      B: { item: 'mysticalagriculture:supremium_essence' },
      C: { item: 'mysticalagradditions:insanium_essence' },
      D: { item: 'mysticalagriculture:awakened_supremium_essence' },
      E: { item: 'dimensionalaltar:wiki_dust' }
    },
    result: {
      id: 'mysticalagradditions:creative_essence',
      count: 1
    }
  })
  event.custom({
    type: 'extendedcrafting:shaped_table',
    pattern: [
      'AAABAAA',
      'ACDEFGA',
      'AHIJKLA',
      'AMZONPA',
      'AQRJSTA',
      'AUVWXYA',
      'AAABAAA'
    ],
    key: {
      A: { item: 'mysticalagriculture:experience_essence' },
      B: { item: 'mysticalagriculture:soulium_dagger' },
      C: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 6.0, type: 'mysticalagriculture:armadillo' } } },
      D: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 4.0, type: 'mysticalagriculture:ghast' } } },
      E: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 10.0, type: 'mysticalagriculture:spider' } } },
      F: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 8.0, type: 'mysticalagriculture:enderman' } } },
      G: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 6.0, type: 'mysticalagriculture:squid' } } },
      H: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 10.0, type: 'mysticalagriculture:skeleton' } } },
      I: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 12.0, type: 'mysticalagriculture:slime' } } },
      J: { item: 'mysticalagradditions:creative_essence' },
      K: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 6.0, type: 'mysticalagriculture:fish' } } },
      L: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 6.0, type: 'mysticalagriculture:turtle' } } },
      M: { item: 'mysticalagriculture:passive_soulium_dagger' },
      N: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 10.0, type: 'mysticalagriculture:creeper' } } },
      O: { item: 'mysticalagriculture:soul_jar' },
      P: { item: 'mysticalagriculture:hostile_soulium_dagger' },
      Q: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 10.0, type: 'mysticalagriculture:zombie' } } },
      R: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 10.0, type: 'mysticalagriculture:blaze' } } },
      S: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 4.0, type: 'mysticalagriculture:breeze' } } },
      T: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 8.0, type: 'mysticalagriculture:pig' } } },
      U: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 8.0, type: 'mysticalagriculture:sheep' } } },
      V: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 8.0, type: 'mysticalagriculture:cow' } } },
      W: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 8.0, type: 'mysticalagriculture:wither_skeleton' } } },
      X: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 8.0, type: 'mysticalagriculture:chicken' } } },
      Y: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 6.0, type: 'mysticalagriculture:phantom' } } },
      Z: { type: 'neoforge:components', items: 'mysticalagriculture:soul_jar', components: { 'mysticalagriculture:soul_jar': { souls: 6.0, type: 'mysticalagriculture:rabbit' } } }
    },
    result: {
      id: 'mysticalagriculture:creative_soulium_dagger',
      count: 1
    }
  })
  event.custom({
    type: 'extendedcrafting:shaped_table',
    pattern: [
      'AABBBAA',
      'CDEFEDC',
      'GEHIOEG',
      'JKLMLNJ',
      'GEHIOEG',
      'CDEFEDC',
      'AABBBAA'
    ],
    key: {
      A: { item: 'cataclysm:ignitium_ingot' },
      B: { item: 'mysticalagradditions:creative_essence' },
      C: { item: 'draconicevolution:draconium_ingot' },
      D: { item: 'sophisticatedstorage:stack_upgrade_omega_tier' },
      E: { item: 'avaritia:singularity' },
      F: { item: 'irons_spellbooks:pyrium_ingot' },
      G: { item: 'mekanism:ultimate_control_circuit' },
      H: { item: 'allthemodium:unobtainium_allthemodium_alloy_ingot' },
      I: { item: 'allthemodium:unobtainium_vibranium_alloy_ingot' },
      J: { item: 'pipez_optimizer:stellar_upgrade' },
      K: { item: 'pipez:wrench' },
      L: { item: 'pipez:universal_pipe' },
      M: { item: 'mekanism_extras:infinite_mechanical_pipe' },
      N: { item: 'pipez:filter_destination_tool' },
      O: { item: 'allthemodium:vibranium_allthemodium_alloy_ingot' }
    },
    result: {
      id: 'pipez:infinity_upgrade',
      count: 1
    }
  })
})