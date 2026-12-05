StartupEvents.registry('entity_type', event => {
    event.create('john_wiki', 'entityjs:mob')
        .mobCategory('monster')
        .sized(1.4, 3.2)
        .clientTrackingRange(64)
        .modelResource(entity => 'kubejs:geo/entity/john_wiki.geo.json')
        .textureResource(entity => 'kubejs:textures/entity/john_wiki.png')
        .animationResource(entity => 'kubejs:animations/entity/john_wiki.animation.json')
        .addAnimationController('mainController', 1, event => {
            if (event.isMoving()) {
                event.thenLoop('walk');
            } else {
                event.thenLoop('idle');
            }
            return true;
        })
        .addAnimationController('castController', 1, event => {
            if (event.entity.isUsingItem() || event.entity.swinging || (event.entity.isCasting && event.entity.isCasting())) {
                event.thenPlay('cast');
                return true;
            }
            return false;
        })
        .attributes(attributes => {
            attributes.add('minecraft:generic.max_health', 500.0)
            attributes.add('minecraft:generic.armor', 30.0)
            attributes.add('minecraft:generic.armor_toughness', 20.0)
            attributes.add('minecraft:generic.knockback_resistance', 1.0)
            attributes.add('minecraft:generic.movement_speed', 0.38)
            attributes.add('minecraft:generic.follow_range', 64.0)
            attributes.add('minecraft:generic.attack_damage', 10.0)
            attributes.add('irons_spellbooks:spell_power', 25.0)
            attributes.add('irons_spellbooks:cast_time_reduction', 0.75)
            attributes.add('irons_spellbooks:cooldown_reduction', 0.75)
        })
})