var JW_AwtColor = Java.loadClass('java.awt.Color');

StartupEvents.registry('item', event => {
    event.create('fisch_wiki')
        .displayName('Fisch Wiki')
        .tooltip("You've finished the modpack! Congrats!")
        .maxStackSize(1)
        .glow(true);
        
    event.create('wiki_dust')
        .displayName('Wiki Dust');
        
    event.create('john_wiki_summoner')
        .displayName('John Wiki Catalyst')
        .maxStackSize(1)
        .glow(true)
        .use((level, player, hand) => {
            if (!level.isClientSide()) {
                let boss = level.createEntity('kubejs:john_wiki');
                boss.setPos(player.x, player.y, player.z);
                boss.spawn();
                if (!player.isCreative()) {
                    player.getItemInHand(hand).shrink(1);
                }
            }
            return true;
        });

    event.create('omni_fish')
        .displayName('Omni Fisch')
        .food(food => {
            food.nutrition(16);
            food.saturation(1.4);
            food.alwaysEdible();
            food.effect('minecraft:regeneration', 200, 1, 1.0);
            food.effect('minecraft:water_breathing', 1200, 0, 1.0);
        })
        .color(0, () => {
            var hue = (Date.now() % 3000) / 3000.0;
            return JW_AwtColor.HSBtoRGB(hue, 0.75, 1.0);
        });

    event.create('fisch')
        .displayName('Fisch')
        .maxStackSize(64)
        .rarity('rare')
        .food(food => {
            food.nutrition(5);
            food.saturation(0.25);
        });
});

StartupEvents.registry('block', event => {
    event.create('wiki_tnt')
        .displayName('WIKI TNT')
        .soundType('grass')
        .hardness(0.0)
        .resistance(0.0)
        .texture('up', 'kubejs:block/wiki_tnt_top')
        .texture('down', 'kubejs:block/wiki_tnt_bottom')
        .texture('north', 'kubejs:block/wiki_tnt_side')
        .texture('south', 'kubejs:block/wiki_tnt_side')
        .texture('east', 'kubejs:block/wiki_tnt_side')
        .texture('west', 'kubejs:block/wiki_tnt_side')
        .texture('particle', 'kubejs:block/wiki_tnt_side');
});

StartupEvents.registry('fluid', event => {
    var fischLiquid = event.create('fisch_liquid')
        .displayName('Fisch Liquid')
        .stillTexture('kubejs:block/fishliquidanimated')
        .flowingTexture('kubejs:block/fishliquidanimated')
        .translucent();

    fischLiquid.bucketItem.displayName('A Bucket of Fisch');
});