var JW_MobEffectCategory = Java.loadClass('net.minecraft.world.effect.MobEffectCategory')
var JW_EffectApplicableResult = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable$Result')

function isWearingAvaritiaArmor(player) {
    if (!player) return false
    var head = player.headArmorItem ? String(player.headArmorItem.id) : ''
    var chest = player.chestArmorItem ? String(player.chestArmorItem.id) : ''
    var legs = player.legsArmorItem ? String(player.legsArmorItem.id) : ''
    var feet = player.feetArmorItem ? String(player.feetArmorItem.id) : ''
    return (
        head === 'avaritia:infinity_helmet' ||
        chest === 'avaritia:infinity_chestplate' ||
        legs === 'avaritia:infinity_leggings' ||
        feet === 'avaritia:infinity_boots'
    )
}

function isNegativeEffect(effHolder) {
    if (!effHolder) return false
    var eff = effHolder.value ? effHolder.value() : effHolder
    var id = effHolder.getRegisteredName ? String(effHolder.getRegisteredName()) : ''
    if (id === 'cataclysm_spellbooks:cursed_frenzy' || id === 'cataclysm_spellbooks:wrathful') {
        return true
    }
    return eff && eff.getCategory && eff.getCategory() == JW_MobEffectCategory.HARMFUL
}

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.living.MobEffectEvent$Applicable', event => {
    var entity = event.entity
    if (!entity || !entity.isPlayer()) return
    if (!isWearingAvaritiaArmor(entity)) return

    var inst = event.effectInstance
    if (inst && isNegativeEffect(inst.getEffect())) {
        event.setResult(JW_EffectApplicableResult.DO_NOT_APPLY)
    }
})

PlayerEvents.tick(event => {
    var player = event.player
    if (player.level.clientSide) return
    if (!isWearingAvaritiaArmor(player)) return

    var toRemove = []
    player.activeEffects.forEach(inst => {
        var effHolder = inst.getEffect()
        if (isNegativeEffect(effHolder)) {
            toRemove.push(effHolder)
        }
    })

    toRemove.forEach(effHolder => {
        player.removeEffect(effHolder)
    })

    if (player.headArmorItem && String(player.headArmorItem.id) === 'avaritia:infinity_helmet') {
        if (!player.hasEffect('minecraft:night_vision')) {
            player.potionEffects.add('minecraft:night_vision', 400, 0, false, false)
        }
    }
})
