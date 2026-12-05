function gradientText(text, startHex, endHex) {
  let result = Text.empty();
  let r1 = (startHex >> 16) & 255, g1 = (startHex >> 8) & 255, b1 = startHex & 255;
  let r2 = (endHex >> 16) & 255, g2 = (endHex >> 8) & 255, b2 = endHex & 255;
  for (let i = 0; i < text.length; i++) {
    let ratio = text.length > 1 ? i / (text.length - 1) : 0;
    let r = Math.round(r1 + (r2 - r1) * ratio);
    let g = Math.round(g1 + (g2 - g1) * ratio);
    let b = Math.round(b1 + (b2 - b1) * ratio);
    let hex = (r << 16) | (g << 8) | b;
    result.append(Text.of(text[i]).color(hex).bold());
  }
  return result;
}

StartupEvents.registry('item', event => {
  event.create('wiki_staff', 'irons_spells_js:staff')
    .displayName(gradientText('Wiki Staff', 0x2B2B2B, 0xFFFFFF))
    .rarity('epic')
    .maxDamage(2500);
});

ItemEvents.modification(event => {
  event.modify('kubejs:wiki_staff', item => {
    let am = Item.of('kubejs:wiki_staff').attributeModifiers;
    am = am.withModifierAdded('minecraft:generic.attack_damage', { id: 'kubejs:wiki_damage', amount: 67.0, operation: 'add_value' }, 'mainhand');
    am = am.withModifierAdded('minecraft:generic.attack_speed', { id: 'kubejs:wiki_speed', amount: 1, operation: 'add_value' }, 'mainhand');
    am = am.withModifierAdded('irons_spellbooks:eldritch_spell_power', { id: 'kubejs:wiki_eldritch', amount: 0.50, operation: 'add_multiplied_base' }, 'mainhand');
    am = am.withModifierAdded('irons_spellbooks:spell_power', { id: 'kubejs:wiki_power', amount: 1.0, operation: 'add_multiplied_base' }, 'mainhand');
    am = am.withModifierAdded('irons_spellbooks:cooldown_reduction', { id: 'kubejs:wiki_cd', amount: 0.55, operation: 'add_multiplied_base' }, 'mainhand');
    am = am.withModifierAdded('irons_spellbooks:max_mana', { id: 'kubejs:wiki_mana', amount: 100000, operation: 'add_value' }, 'mainhand');
    am = am.withModifierAdded('irons_spellbooks:mana_regen', { id: 'kubejs:wiki_regen', amount: 100.0, operation: 'add_multiplied_base' }, 'mainhand');
    item.setAttributeModifiersWithTooltip(am.modifiers());
  });
});