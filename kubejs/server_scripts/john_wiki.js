var JW_MoverType = Java.loadClass('net.minecraft.world.entity.MoverType')
var JW_Vec3 = Java.loadClass('net.minecraft.world.phys.Vec3') 
var JW_WizardAttackGoal = Java.loadClass('io.redspace.ironsspellbooks.entity.mobs.goals.WizardAttackGoal')
var JW_SpellRegistry = Java.loadClass('io.redspace.ironsspellbooks.api.registry.SpellRegistry')
var JW_MeleeAttackGoal = Java.loadClass('net.minecraft.world.entity.ai.goal.MeleeAttackGoal')
var JW_WaterAvoidingRandomStrollGoal = Java.loadClass('net.minecraft.world.entity.ai.goal.WaterAvoidingRandomStrollGoal')
var JW_LookAtPlayerGoal = Java.loadClass('net.minecraft.world.entity.ai.goal.LookAtPlayerGoal')
var JW_FloatGoal = Java.loadClass('net.minecraft.world.entity.ai.goal.FloatGoal')
var JW_NearestAttackableTargetGoal = Java.loadClass('net.minecraft.world.entity.ai.goal.target.NearestAttackableTargetGoal')
var JW_HurtByTargetGoal = Java.loadClass('net.minecraft.world.entity.ai.goal.target.HurtByTargetGoal')
var JW_Player = Java.loadClass('net.minecraft.world.entity.player.Player')
var JW_InteractionHand = Java.loadClass('net.minecraft.world.InteractionHand')
var JW_EventPriority = Java.loadClass('net.neoforged.bus.api.EventPriority')

var JW_PlayerGrace = new Map()

function setPlayerAggroGrace(player, ticks) {
    if (!player) return
    JW_PlayerGrace.set(String(player.uuid), player.level.time + ticks)
}

function hasPlayerAggroGrace(player) {
    if (!player) return false
    var id = String(player.uuid)
    if (!JW_PlayerGrace.has(id)) return false
    var until = JW_PlayerGrace.get(id)
    var now = player.level.time
    if (Math.min(now, until) == now && now != until) {
        return true
    }
    JW_PlayerGrace.delete(id)
    return false
}

function dropJohnWikiLoot(entity) {
    if (!entity || entity.level.clientSide) return
    var pData = entity.persistentData
    if (pData.contains('jwLootDropped') && pData.getBoolean('jwLootDropped')) return
    pData.putBoolean('jwLootDropped', true)

    var itemEnt = entity.level.createEntity('minecraft:item')
    itemEnt.item = Item.of('kubejs:fisch_wiki')
    itemEnt.setPos(entity.x, entity.y + 0.5, entity.z)
    itemEnt.setInvulnerable(true)
    itemEnt.spawn()
}

function applyTrueDamageToPlayer(target, percent) {
    if (!target || !target.isAlive() || target.isCreative() || target.isSpectator()) return
    if (hasPlayerAggroGrace(target)) return

    var now = target.level.time
    var pData = target.persistentData
    var lastJwHit = pData.contains('lastJwHitTick') ? pData.getLong('lastJwHitTick') : 0
    var elapsed = now - lastJwHit
    if (Math.min(elapsed, 8) == elapsed && elapsed != 8) return
    pData.putLong('lastJwHitTick', now)

    var resEffect = target.getEffect('minecraft:resistance')
    if (resEffect && resEffect.amplifier >= 1) {
        target.removeEffect('minecraft:resistance')
    }
    var regEffect = target.getEffect('minecraft:regeneration')
    if (regEffect && regEffect.amplifier >= 1) {
        target.removeEffect('minecraft:regeneration')
    }

    var scaledPercent = Math.max(percent * 1.8, 0.12)
    var pierceDamage = Math.max(4.0, target.maxHealth * scaledPercent)

    var absorption = target.absorptionAmount
    if (absorption > 0.0) {
        var absorbed = Math.min(absorption, pierceDamage)
        target.setAbsorptionAmount(Math.max(0.0, absorption - absorbed))
        pierceDamage = pierceDamage - absorbed
    }

    var nextHp = Math.max(0.0, target.health - pierceDamage)

    target.hurtTime = 10
    target.invulnerableTime = 0
    if (target.level.server) {
        target.level.server.runCommandSilent('playsound minecraft:entity.player.hurt player @a ' + target.x + ' ' + target.y + ' ' + target.z + ' 1 1')
    }

    if (nextHp == 0.0) {
        setPlayerAggroGrace(target, 160)
        target.setHealth(0.0)
        target.attack(target.damageSources().genericKill(), 999999.0)
        if (target.isAlive()) {
            target.kill()
        }
    } else {
        target.setHealth(nextHp)
    }
}

EntityJSEvents.addGoalSelectors('kubejs:john_wiki', event => {
    event.arbitraryGoal(0, entity => new JW_FloatGoal(entity))
    event.arbitraryGoal(1, entity => new JW_WizardAttackGoal(entity, 1.0, 50, 80)
        .setSpells(
            [
                JW_SpellRegistry.getSpell('cataclysm_spellbooks:abyssal_blast'),
                JW_SpellRegistry.getSpell('cataclysm_spellbooks:abyssal_beam'),
                JW_SpellRegistry.getSpell('cataclysm_spellbooks:incineration'),
                JW_SpellRegistry.getSpell('cataclysm_spellbooks:unfolding_coruscation'),
                JW_SpellRegistry.getSpell('cataclysm_spellbooks:infernal_strike'),
                JW_SpellRegistry.getSpell('cataclysm_spellbooks:abyss_orb'),
                JW_SpellRegistry.getSpell('cataclysm_spellbooks:desert_stele'),
                JW_SpellRegistry.getSpell('cataclysm_spellbooks:sandstorm'),
                JW_SpellRegistry.getSpell('irons_spellbooks:eldritch_blast'),
                JW_SpellRegistry.getSpell('irons_spellbooks:sonic_boom'),
                JW_SpellRegistry.getSpell('irons_spellbooks:thunderstorm'),
                JW_SpellRegistry.getSpell('irons_spellbooks:starfall'),
                JW_SpellRegistry.getSpell('irons_spellbooks:sunbeam'),
                JW_SpellRegistry.getSpell('irons_spellbooks:chain_lightning'),
                JW_SpellRegistry.getSpell('irons_spellbooks:lightning_lance'),
                JW_SpellRegistry.getSpell('irons_spellbooks:fireball')
            ],
            [], [], []
        )
        .setSpellQuality(1.0, 1.0)
        .setAllowFleeing(false)
    )
    event.arbitraryGoal(2, entity => new JW_MeleeAttackGoal(entity, 1.25, true))
    event.arbitraryGoal(3, entity => new JW_WaterAvoidingRandomStrollGoal(entity, 0.8))
    event.arbitraryGoal(4, entity => new JW_LookAtPlayerGoal(entity, JW_Player, 16.0))
})

EntityJSEvents.addGoals('kubejs:john_wiki', event => {
    event.arbitraryTargetGoal(1, entity => new JW_HurtByTargetGoal(entity))
    event.arbitraryTargetGoal(2, entity => new JW_NearestAttackableTargetGoal(entity, JW_Player, true))
})
ServerEvents.tick(event => {
    event.server.getAllLevels().forEach(level => {
        var jwList = []
        var itemList = []

        level.getEntities().forEach(entity => {
            if (entity.type === 'kubejs:john_wiki') {
                jwList.push(entity)
            } else if (entity.type === 'minecraft:item') {
                itemList.push(entity)
            }
        })

        jwList.forEach(entity => {
            entity.setPersistenceRequired()

            var pData = entity.persistentData
            if (!pData.contains('arenaX')) {
                pData.putDouble('arenaX', entity.x)
                pData.putDouble('arenaY', entity.y)
                pData.putDouble('arenaZ', entity.z)
            } else {
                var ax = pData.getDouble('arenaX')
                var ay = pData.getDouble('arenaY')
                var az = pData.getDouble('arenaZ')
                var dx = entity.x - ax
                var dy = entity.y - ay
                var dz = entity.z - az
                var leashDistSq = dx * dx + dy * dy + dz * dz
                if (Math.max(leashDistSq, 2500.0) == leashDistSq || Math.min(entity.y, -120.0) == entity.y) {
                    entity.teleportTo(ax, ay, az)
                }
            }

            if (!pData.contains('realHp')) {
                pData.putFloat('realHp', entity.maxHealth)
            }

            var trackedHp = pData.getFloat('realHp')
            if (Math.max(trackedHp, 0.0) == trackedHp && trackedHp != 0.0) {
                entity.deathTime = 0
                if (entity.health != trackedHp) {
                    entity.setHealth(trackedHp)
                }
                if (Math.min(entity.bbHeight, 1.5) == entity.bbHeight && entity.bbHeight != 1.5) {
                    entity.refreshDimensions()
                }
            }

            var now = level.time
            var castAnimUntil = pData.contains('jwCastAnimUntil') ? pData.getLong('jwCastAnimUntil') : 0

            var curTarget = entity.target
            if (curTarget && curTarget.isPlayer() && hasPlayerAggroGrace(curTarget)) {
                entity.setTarget(null)
                curTarget = null
            }
            if (!curTarget || !curTarget.isAlive()) {
                var nearest = null
                var bestDist = 2304.0
                level.players.forEach(pl => {
                    if (pl.isAlive() && !pl.isCreative() && !pl.isSpectator() && !hasPlayerAggroGrace(pl)) {
                        var d = pl.distanceToSqr(entity)
                        if (Math.min(d, bestDist) == d) {
                            bestDist = d
                            nearest = pl
                        }
                    }
                })
                if (nearest) {
                    entity.setTarget(nearest)
                    curTarget = nearest
                }
            }
            if (curTarget && curTarget.isAlive()) {
                var vx = curTarget.x - entity.x
                var vz = curTarget.z - entity.z
                var dist = Math.sqrt(vx * vx + vz * vz)
                var yaw = (Math.atan2(vz, vx) * 180.0 / Math.PI) - 90.0
                entity.setYRot(yaw)
                entity.yHeadRot = yaw
                entity.yBodyRot = yaw
                entity.lookControl.setLookAt(curTarget, 30.0, 30.0)

                if (Math.max(dist, 2.2) == dist) {
                    var stepSpeed = 0.24
                    var nextX = entity.x + (vx / dist) * stepSpeed
                    var nextZ = entity.z + (vz / dist) * stepSpeed
                    var nextY = entity.y
                    var frontBlock = level.getBlock(Math.floor(nextX), Math.floor(nextY), Math.floor(nextZ))
                    var aboveBlock = level.getBlock(Math.floor(nextX), Math.floor(nextY + 1.0), Math.floor(nextZ))
                    if (frontBlock.blockState.blocksMotion() && !aboveBlock.blockState.blocksMotion()) {
                        nextY = Math.floor(nextY) + 1.0
                    } else if (frontBlock.blockState.blocksMotion() && aboveBlock.blockState.blocksMotion()) {
                        nextX = entity.x
                        nextZ = entity.z
                    }
                    entity.setPos(nextX, nextY, nextZ)
                    entity.zza = 1.0
                }
            }

            var lastMelee = pData.contains('lastJwMeleeTick') ? pData.getLong('lastJwMeleeTick') : 0

            level.players.forEach(p => {
                var distSq = p.distanceToSqr(entity)

                var meleeElapsed = now - lastMelee
                if (entity.isAlive() && !hasPlayerAggroGrace(p) && Math.min(distSq, 6.25) == distSq && Math.max(meleeElapsed, 15) == meleeElapsed && !p.isCreative() && !p.isSpectator()) {
                    pData.putLong('lastJwMeleeTick', now)
                    entity.swing(JW_InteractionHand.MAIN_HAND)
                    applyTrueDamageToPlayer(p, 0.06)
                }

                if (entity.isAlive() && !hasPlayerAggroGrace(p) && Math.min(distSq, 2304) == distSq && Math.max(p.hurtTime, 8) == p.hurtTime && !p.isCreative() && !p.isSpectator()) {
                    applyTrueDamageToPlayer(p, 0.08)
                }
            })

            itemList.forEach(itemEnt => {
                var itemDistSq = itemEnt.distanceToSqr(entity)
                if (Math.min(itemDistSq, 4096) == itemDistSq) {
                    itemEnt.setInvulnerable(true)
                    itemEnt.clearFire()
                }
            })
        })
    })
})

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.ProjectileImpactEvent', event => {
    var ray = event.rayTraceResult
    if (ray && ray.entity && ray.entity.type === 'kubejs:john_wiki') {
        var proj = event.projectile
        var projType = proj ? String(proj.type) : ''
        var isMagicProj =
            projType.includes('irons_spellbooks') ||
            projType.includes('cataclysm_spellbooks') ||
            projType.includes('ars_nouveau')

        if (!isMagicProj) {
            event.setCanceled(true)
            if (proj) {
                proj.discard()
            }
        }
    }
})

NativeEvents.onEvent('net.neoforged.neoforge.event.entity.player.AttackEntityEvent', event => {
    var target = event.target
    if (!target || target.type !== 'kubejs:john_wiki') return

    var player = event.entity
    var item = player.mainHandItem
    var itemId = item ? String(item.id) : ''

    if (itemId == 'kubejs:wiki_staff') {
        event.setCanceled(true)
        if (!player.level.clientSide) {
            var pData = target.persistentData
            pData.putFloat('realHp', 0.0)
            target.hurtTime = 0
            target.invulnerableTime = 0
            dropJohnWikiLoot(target)
            target.setHealth(0.0)
            target.attack(player.damageSources().genericKill(), 999999.0)
            if (target.isAlive()) {
                target.kill()
            }
        }
        return
    }

    if (itemId == 'avaritia:infinity_sword' || itemId == 'avaritia_spear:infinity_spear') {
        event.setCanceled(true)

        if (!player.level.clientSide) {
            var pData = target.persistentData
            var now = target.level.time
            var lastHit = pData.contains('lastInfinityHit') ? pData.getLong('lastInfinityHit') : 0
            if (Math.min(now - lastHit, 8) == (now - lastHit) && (now - lastHit) != 8) return
            pData.putLong('lastInfinityHit', now)

            if (!pData.contains('realHp')) {
                pData.putFloat('realHp', target.maxHealth)
            }

            var trackedHp = pData.getFloat('realHp')
            var nextHp = Math.max(0.0, trackedHp - 4.0)
            pData.putFloat('realHp', nextHp)

            target.hurtTime = 0
            target.invulnerableTime = 0
            target.attack(player.damageSources().genericKill(), 0.01)
            target.setHealth(nextHp)
            if (nextHp == 0.0) {
                dropJohnWikiLoot(target)
                target.kill()
            }
        }
    } else {
        event.setCanceled(true)
    }
})
EntityEvents.beforeHurt('kubejs:john_wiki', event => {
    var entity = event.entity
    var pData = entity.persistentData
    if (!pData.contains('realHp')) {
        pData.putFloat('realHp', entity.maxHealth)
    }

    var source = event.source
    var actual = source.actual

    if (actual && actual.isPlayer() && (
        String(actual.mainHandItem.id) == 'kubejs:wiki_staff' ||
        String(actual.offHandItem.id) == 'kubejs:wiki_staff'
    )) {
        pData.putFloat('realHp', 0.0)
        dropJohnWikiLoot(entity)
        event.damage = 999999.0
        entity.setHealth(0.0)
        return
    }

    var msgId = String(source.type().msgId())

    if (msgId === 'genericKill' && Math.min(event.damage, 0.05) == event.damage) {
        return
    }

    var blockedEnv = [
        'genericKill', 'outOfWorld', 'inFire', 'onFire', 'lava', 'hotFloor',
        'fall', 'drown', 'cramming', 'cactus', 'sweetBerryBush', 'freeze',
        'starve', 'suffocate', 'flyIntoWall', 'stalagmite', 'fallingBlock'
    ]
    if (blockedEnv.indexOf(msgId) !== -1) {
        event.cancel()
        return
    }
    actual = source.actual
    var direct = source.directEntity
    var directType = direct ? String(direct.type) : ''

    if (actual && actual.isPlayer() && actual.mainHandItem && String(actual.mainHandItem.id) == 'avaritia_spear:infinity_spear') {
        var nowSpear = entity.level.time
        var lastSpearHit = pData.contains('lastInfinityHit') ? pData.getLong('lastInfinityHit') : 0
        if (Math.max(nowSpear - lastSpearHit, 8) == (nowSpear - lastSpearHit)) {
            pData.putLong('lastInfinityHit', nowSpear)
            var curHp = pData.getFloat('realHp')
            var afterHp = Math.max(0.0, curHp - 4.0)
            pData.putFloat('realHp', afterHp)
            if (afterHp == 0.0) {
                dropJohnWikiLoot(entity)
            }
            event.damage = 4.0
            return
        }
        event.cancel()
        return
    }

    var isBowOrProjectile =
        msgId === 'arrow' ||
        msgId === 'trident' ||
        msgId === 'thrown' ||
        directType.includes('arrow') ||
        directType.includes('heaven') ||
        directType.includes('trident') ||
        directType.includes('bow') ||
        (actual && actual.isPlayer() && actual.mainHandItem && (
            String(actual.mainHandItem.id).includes('bow') ||
            String(actual.mainHandItem.id).includes('trident')
        ))

    if (isBowOrProjectile) {
        if (direct && direct != actual) {
            direct.discard()
        }
        event.cancel()
        return
    }

    var isSummon = actual && (
        String(actual.type).includes('summon') ||
        String(actual.type).includes('ars_nouveau') ||
        String(actual.type).includes('irons_spellbooks') ||
        (actual.getOwner && actual.getOwner() != null)
    )

    var isDirectMelee =
        direct != null &&
        actual != null &&
        direct == actual &&
        !isSummon &&
        (msgId === 'player' || msgId === 'mob')

    if (isDirectMelee) {
        event.cancel()
        return
    }

    var now = entity.level.time
    var lastHit = pData.contains('lastSpellTick') ? pData.getLong('lastSpellTick') : 0
    var ticksSinceLast = now - lastHit

    if (Math.min(ticksSinceLast, 4) == ticksSinceLast && ticksSinceLast != 4) {
        event.cancel()
        return
    }
    pData.putLong('lastSpellTick', now)

    var castTimeTicks = 0
    var cooldownTicks = 0
    try {
        if (source.getSpell && source.getSpell() != null) {
            var sp = source.getSpell()
            if (sp.getCastTime) {
                castTimeTicks = sp.getCastTime(1)
            }
            if (sp.getSpellCooldown) {
                cooldownTicks = sp.getSpellCooldown()
            }
        }
    } catch (e) {}

    var isHeavySpell =
        Math.max(castTimeTicks, 40) == castTimeTicks ||
        Math.max(cooldownTicks, 40) == cooldownTicks ||
        Math.max(event.damage, 20.0) == event.damage

    var scaledDamage = 0.75
    if (isHeavySpell) {
        scaledDamage = Math.min(3.0, Math.max(1.0, event.damage * 0.08))
    } else {
        scaledDamage = Math.min(1.0, Math.max(0.5, event.damage * 0.04))
    }

    var trackedHp = pData.getFloat('realHp')
    var nextHp = Math.max(0.0, trackedHp - scaledDamage)
    pData.putFloat('realHp', nextHp)

    if (nextHp == 0.0) {
        dropJohnWikiLoot(entity)
    }

    event.damage = scaledDamage
})
function isSourceJohnWiki(source) {
    if (!source) return false
    var srcEntity = null
    var dirEntity = null
    try { srcEntity = source.getEntity() } catch (e) {}
    try { dirEntity = source.getDirectEntity() } catch (e) {}
    var actual = source.actual || srcEntity
    var immediate = source.immediate || dirEntity

    var owner = null
    try {
        if (actual && actual.getOwner) owner = actual.getOwner()
        if (!owner && immediate && immediate.getOwner) owner = immediate.getOwner()
    } catch (e) {}

    return (
        (actual && actual.type === 'kubejs:john_wiki') ||
        (immediate && immediate.type === 'kubejs:john_wiki') ||
        (owner && owner.type === 'kubejs:john_wiki')
    )
}

try {
    NativeEvents.onEvent(JW_EventPriority.HIGHEST, 'net.neoforged.neoforge.event.entity.EntityInvulnerabilityCheckEvent', event => {
        var target = event.entity
        if (!target || !target.isPlayer()) return
        if (isSourceJohnWiki(event.source)) {
            if (hasPlayerAggroGrace(target)) {
                event.setInvulnerable(true)
                return
            }
            event.setInvulnerable(false)
            if (!target.level.clientSide) {
                applyTrueDamageToPlayer(target, 0.06)
            }
        }
    })
} catch (e) {}

NativeEvents.onEvent(JW_EventPriority.HIGHEST, 'net.neoforged.neoforge.event.entity.living.LivingIncomingDamageEvent', event => {
    var target = event.entity
    if (!target || !target.isPlayer() || target.level.clientSide) return
    if (isSourceJohnWiki(event.source)) {
        if (hasPlayerAggroGrace(target)) {
            event.setCanceled(true)
            return
        }
        applyTrueDamageToPlayer(target, 0.06)
    }
})

NativeEvents.onEvent(JW_EventPriority.LOWEST, 'net.neoforged.neoforge.event.entity.living.LivingDamageEvent$Pre', event => {
    var target = event.entity
    if (!target || !target.isPlayer() || target.level.clientSide) return
    if (isSourceJohnWiki(event.source)) {
        if (hasPlayerAggroGrace(target)) {
            event.newDamage = 0.0
            return
        }
        applyTrueDamageToPlayer(target, 0.06)
        if (Math.min(event.newDamage, 4.0) == event.newDamage) {
            event.newDamage = 4.0
        }
    }
})

NativeEvents.onEvent(JW_EventPriority.HIGHEST, 'net.neoforged.neoforge.event.entity.living.LivingChangeTargetEvent', event => {
    var entity = event.entity
    if (!entity) return

    var owner = null
    try {
        if (entity.getOwner) owner = entity.getOwner()
    } catch (e) {}

    var isJwOrSummon =
        entity.type === 'kubejs:john_wiki' ||
        (owner && owner.type === 'kubejs:john_wiki')

    if (!isJwOrSummon) return

    var nextTarget = event.newAboutToBeSetTarget
    if (nextTarget && nextTarget.isPlayer() && hasPlayerAggroGrace(nextTarget)) {
        event.setCanceled(true)
    }
})

PlayerEvents.respawned(event => {
    setPlayerAggroGrace(event.player, 130)
})

var JW_DespawnResult = Java.loadClass('net.neoforged.neoforge.event.entity.living.MobDespawnEvent$Result')

EntityEvents.spawned('kubejs:john_wiki', event => {
    var entity = event.entity
    entity.setPersistenceRequired()
    entity.refreshDimensions()
    try {
        entity.setAttributeBaseValue('minecraft:generic.movement_speed', 0.38)
        entity.setAttributeBaseValue('minecraft:generic.follow_range', 64.0)
        entity.setAttributeBaseValue('minecraft:generic.step_height', 1.2)
        entity.setAttributeBaseValue('irons_spellbooks:max_mana', 999999.0)
        entity.setAttributeBaseValue('irons_spellbooks:cooldown_reduction', 0.5)
    } catch (e) {}
})

try {
    NativeEvents.onEvent(JW_EventPriority.HIGHEST, 'io.redspace.ironsspellbooks.api.events.SpellOnCastEvent', event => {
        var entity = event.entity
        if (!entity || entity.type !== 'kubejs:john_wiki') return
        var spellId = String(event.spellId)
        var pData = entity.persistentData
        var lastSpell = pData.contains('lastJwSpell') ? String(pData.getString('lastJwSpell')) : ''
        if (lastSpell === spellId) {
            event.setCanceled(true)
            return
        }
        pData.putString('lastJwSpell', spellId)
        pData.putLong('jwCastAnimUntil', entity.level.time + 25)
        entity.swing(JW_InteractionHand.MAIN_HAND)
    })
} catch (e) {}

NativeEvents.onEvent(JW_EventPriority.HIGHEST, 'net.neoforged.neoforge.event.entity.living.MobDespawnEvent', event => {
    var entity = event.entity
    if (entity && entity.type === 'kubejs:john_wiki') {
        event.setResult(JW_DespawnResult.DENY)
    }
})

NativeEvents.onEvent(JW_EventPriority.HIGHEST, 'net.neoforged.neoforge.event.entity.EntityLeaveLevelEvent', event => {
    var entity = event.entity
    if (!entity || entity.type !== 'kubejs:john_wiki' || entity.level.clientSide) return
    var reason = String(entity.getRemovalReason())
    if (reason !== 'KILLED' && reason !== 'null') {
        if (entity.level.server) {
            entity.level.server.tell('[John Wiki Debug] Removed from level! Reason: ' + reason + ' at ' + Math.floor(entity.x) + ', ' + Math.floor(entity.y) + ', ' + Math.floor(entity.z))
        }
    }
})

NativeEvents.onEvent(JW_EventPriority.HIGHEST, 'net.neoforged.neoforge.event.entity.living.LivingDeathEvent', event => {
    var entity = event.entity
    if (!entity || entity.type !== 'kubejs:john_wiki') return
    var pData = entity.persistentData
    var trackedHp = pData.contains('realHp') ? pData.getFloat('realHp') : entity.maxHealth
    if (Math.max(trackedHp, 0.0) == trackedHp && trackedHp != 0.0) {
        event.setCanceled(true)
        entity.deathTime = 0
        entity.setHealth(trackedHp)
        entity.refreshDimensions()
    }
})

EntityEvents.death('kubejs:john_wiki', event => {
    var pData = event.entity.persistentData
    var trackedHp = pData.contains('realHp') ? pData.getFloat('realHp') : 0.0
    if (trackedHp == 0.0) {
        dropJohnWikiLoot(event.entity)
    }
})

ItemEvents.rightClicked('kubejs:john_wiki_spawn_egg', event => {
    event.cancel()
})

EntityEvents.spawned('minecraft:item', event => {
    var itemEnt = event.entity
    if (!itemEnt || itemEnt.level.clientSide) return
    var nearJw = false
    itemEnt.level.getEntities().forEach(e => {
        if (e.type === 'kubejs:john_wiki' && Math.min(e.distanceToSqr(itemEnt), 4096) == e.distanceToSqr(itemEnt)) {
            nearJw = true
        }
    })
    if (nearJw) {
        itemEnt.setInvulnerable(true)
        itemEnt.clearFire()
    }
})

EntityEvents.beforeHurt('minecraft:item', event => {
    var itemEnt = event.entity
    if (!itemEnt || itemEnt.level.clientSide) return
    var nearJw = false
    itemEnt.level.getEntities().forEach(e => {
        if (e.type === 'kubejs:john_wiki' && Math.min(e.distanceToSqr(itemEnt), 4096) == e.distanceToSqr(itemEnt)) {
            nearJw = true
        }
    })
    if (nearJw) {
        itemEnt.setInvulnerable(true)
        itemEnt.clearFire()
        event.cancel()
    }
})

NativeEvents.onEvent(JW_EventPriority.HIGHEST, 'net.neoforged.neoforge.event.entity.EntityInvulnerabilityCheckEvent', event => {
    var target = event.entity
    if (!target || target.type !== 'minecraft:item') return
    var nearJw = false
    target.level.getEntities().forEach(e => {
        if (e.type === 'kubejs:john_wiki' && Math.min(e.distanceToSqr(target), 4096) == e.distanceToSqr(target)) {
            nearJw = true
        }
    })
    if (nearJw) {
        event.setInvulnerable(true)
    }
})