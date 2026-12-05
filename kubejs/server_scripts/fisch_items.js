const WikiFTBChunksAPI = Java.loadClass('dev.ftb.mods.ftbchunks.api.FTBChunksAPI')
const WikiAABB = Java.loadClass('net.minecraft.world.phys.AABB')
const WikiMCBlocks = Java.loadClass('net.minecraft.world.level.block.Blocks')
const WikiChunkPacket = Java.loadClass('net.minecraft.network.protocol.game.ClientboundLevelChunkWithLightPacket')
const WikiLightPacket = Java.loadClass('net.minecraft.network.protocol.game.ClientboundLightUpdatePacket')
const WikiSectionPos = Java.loadClass('net.minecraft.core.SectionPos')

BlockEvents.rightClicked('kubejs:wiki_tnt', event => {
    const { level, block, player, hand } = event

    if (level.isClientSide() || hand != 'MAIN_HAND') return

    const held = player.mainHandItem
    if (held.id != 'minecraft:flint_and_steel') return

    const claimedSet = getClaimedChunkSet(level, player)
    const startChunkKey = (block.x >> 4) + ',' + (block.z >> 4)
    if (claimedSet[startChunkKey]) {
        player.statusMessage = Text.red('You cannot ignite WIKI TNT inside a claimed chunk!')
        event.cancel()
        return
    }

    if (!player.isCreative()) {
        held.damageValue++
        if (held.damageValue >= held.maxDamage) {
            held.count = 0
        }
    }

    level.destroyBlock(block.pos, false)

    const sx = block.x + 0.5
    const sy = block.y + 0.05
    const sz = block.z + 0.5
    const uniqueTag = 'wiki_tnt_' + Math.floor(Math.random() * 100000000)

    level.server.runCommandSilent('summon minecraft:armor_stand ' + sx + ' ' + sy + ' ' + sz + ' {Invisible:1b,Invulnerable:1b,Silent:1b,Small:1b,Tags:["' + uniqueTag + '"],Motion:[0.0,0.22,0.0],Passengers:[{id:"minecraft:block_display",Tags:["' + uniqueTag + '","wiki_tnt_disp"],block_state:{Name:"kubejs:wiki_tnt"},transformation:[1f,0f,0f,-0.5f,0f,1f,0f,-0.98f,0f,0f,1f,-0.5f,0f,0f,0f,1f]}]}')
    level.server.runCommandSilent('playsound minecraft:entity.tnt.primed block @a ' + sx + ' ' + sy + ' ' + sz + ' 1 1')

    for (let t = 5; !(t >= 80); t += 5) {
        let tickNow = t
        level.server.scheduleInTicks(tickNow, () => {
            level.server.runCommandSilent('execute at @e[tag=' + uniqueTag + ',type=minecraft:armor_stand] run particle minecraft:smoke ~ ~1.05 ~ 0.1 0.1 0.1 0.01 3')

            if ((tickNow / 5) % 2 == 1) {
                level.server.runCommandSilent('execute as @e[tag=' + uniqueTag + ',type=minecraft:block_display] run data merge entity @s {brightness:{sky:15,block:15},glowing:1b,transformation:[1.12f,0f,0f,-0.56f,0f,1.12f,0f,-0.98f,0f,0f,1.12f,-0.56f,0f,0f,0f,1f]}')
            } else {
                level.server.runCommandSilent('execute as @e[tag=' + uniqueTag + ',type=minecraft:block_display] run data merge entity @s {brightness:{sky:-1,block:-1},glowing:0b,transformation:[1f,0f,0f,-0.5f,0f,1f,0f,-0.98f,0f,0f,1f,-0.5f,0f,0f,0f,1f]}')
            }
        })
    }

    level.server.scheduleInTicks(80, () => {
        const searchBox = new WikiAABB(sx - 32, sy - 64, sz - 32, sx + 32, sy + 32, sz + 32)
        const entities = level.getEntities(null, searchBox)

        let ex = sx
        let ey = sy
        let ez = sz

        entities.forEach(e => {
            if (e.tags.contains(uniqueTag) && e.type == 'minecraft:armor_stand') {
                ex = e.x
                ey = e.y
                ez = e.z
            }
        })

        level.server.runCommandSilent('kill @e[tag=' + uniqueTag + ']')

        const pos = BlockPos.containing(ex, ey + 0.5, ez)
        const notifyBox = new WikiAABB(ex - 64, ey - 64, ez - 64, ex + 64, ey + 64, ez + 64)
        const nearbyPlayers = level.getEntities(null, notifyBox)

        const currentClaims = getClaimedChunkSet(level, null)
        const endChunkKey = (pos.x >> 4) + ',' + (pos.z >> 4)
        if (currentClaims[endChunkKey]) {
            level.server.runCommandSilent('playsound minecraft:block.fire.extinguish block @a ' + ex + ' ' + ey + ' ' + ez + ' 2 0.8')
            level.server.runCommandSilent('particle minecraft:large_smoke ' + ex + ' ' + ey + ' ' + ez + ' 1 1 1 0.05 40 force')
            nearbyPlayers.forEach(p => {
                if (p.isPlayer()) {
                    p.statusMessage = Text.yellow('Dud! WIKI TNT cannot detonate inside a claimed chunk.')
                }
            })
            return
        }

        if (Math.floor(Math.random() * 2) == 0) {
            nearbyPlayers.forEach(p => {
                if (p.isPlayer()) {
                    p.statusMessage = Text.green('Trolled :)')
                }
            })

            level.server.runCommandSilent('playsound minecraft:entity.firework_rocket.launch ambient @a ' + ex + ' ' + ey + ' ' + ez + ' 2 1')

            for (let f = 0; !(f >= 5); f++) {
                let offsetX = (Math.random() - 0.5) * 3.0
                let offsetZ = (Math.random() - 0.5) * 3.0
                let cmdX = (ex + offsetX).toFixed(2)
                let cmdY = (ey + 0.5).toFixed(2)
                let cmdZ = (ez + offsetZ).toFixed(2)
                level.server.runCommandSilent('summon firework_rocket ' + cmdX + ' ' + cmdY + ' ' + cmdZ + ' {LifeTime:20,FireworksItem:{id:"minecraft:firework_rocket",count:1,components:{"minecraft:fireworks":{flight_duration:1,explosions:[{shape:"large_ball",has_twinkle:1b,has_trail:1b,colors:[I;11743532,3887386,15435844,6719955],fade_colors:[I;15790320]}]}}}}')
            }
        } else {
            nearbyPlayers.forEach(p => {
                if (p.isPlayer()) {
                    p.statusMessage = Text.red('Have you ever seen a nuke ? Your about to.').bold()
                }
            })

            triggerBlackHoleBlast(level, pos, 120)
        }
    })

    event.cancel()
})
function getClaimedChunkSet(level, debugPlayer) {
    let proxySet = {}
    try {
        let wikiApi = WikiFTBChunksAPI.api()
        if (!wikiApi) return proxySet
        let wikiManager = wikiApi.getManager()
        if (!wikiManager) return proxySet

        let wikiAllChunks = wikiManager.getAllClaimedChunks()
        let curDimStr = String(level.dimension)

        wikiAllChunks.forEach(wikiChunk => {
            let wikiDimPos = wikiChunk.getPos()
            if (String(wikiDimPos.dimension().location()) == curDimStr) {
                let cx = wikiDimPos.x()
                let cz = wikiDimPos.z()
                proxySet[cx + ',' + cz] = true
            }
        })
    } catch (e) {
        if (debugPlayer) debugPlayer.tell(Text.red('[WIKI TNT ERR] ' + e))
    }
    return proxySet
}

function vaporizeUnclaimedItems(level, cx, cy, cz, radius, claimedSet) {
    let r = radius + 2
    let rSq = r * r
    let box = new WikiAABB(cx - r, cy - r, cz - r, cx + r, cy + r, cz + r)
    level.getEntities(null, box).forEach(entity => {
        if (entity.type == 'minecraft:item' || entity.type == 'minecraft:falling_block') {
            let dx = entity.x - cx
            let dy = entity.y - cy
            let dz = entity.z - cz
            let distSq = (dx * dx) + (dy * dy) + (dz * dz)
            if (!(distSq > rSq)) {
                let ecx = Math.floor(entity.x) >> 4
                let ecz = Math.floor(entity.z) >> 4
                if (!claimedSet[ecx + ',' + ecz]) {
                    entity.discard()
                }
            }
        }
    })
}

function triggerBlackHoleBlast(level, center, maxRadius) {
    let myRunId = level.server.persistentData.getInt('wiki_tnt_run_id') || 0
    let cx = center.x + 0.5
    let cy = center.y + 0.5
    let cz = center.z + 0.5

    let claimedSet = getClaimedChunkSet(level, null)
    let airState = WikiMCBlocks.AIR.defaultBlockState()
    let bedrockBlock = WikiMCBlocks.BEDROCK
    let minY = level.getMinBuildHeight()
    let maxY = level.getMaxBuildHeight()
    let minSectionY = level.getMinSection()
    let chunkSource = level.getChunkSource()
    let lightEngine = chunkSource.getLightEngine()

    level.server.runCommandSilent('playsound minecraft:entity.wither.spawn master @a ' + cx + ' ' + cy + ' ' + cz + ' 10 0.5')
    level.server.runCommandSilent('particle minecraft:portal ' + cx + ' ' + cy + ' ' + cz + ' 4 4 4 1.5 200 force')

    let mutablePos = BlockPos.containing(center.x, center.y, center.z).mutable()
    let touchedChunksAll = {}

    let shellStep = 4
    let stateObj = {
        r: 4,
        dx: -4,
        dy: -4,
        dz: -4
    }

    function relightChunkAndSend(chunk, players, sendBlocks) {
        let cPos = chunk.getPos()
        let baseX = cPos.getMinBlockX()
        let baseZ = cPos.getMinBlockZ()

        let sectionCount = chunk.getSectionsCount()
        for (let s = 0; !(s >= sectionCount); s++) {
            let secY = minSectionY + s
            let sec = chunk.getSection(s)
            lightEngine['updateSectionStatus(net.minecraft.core.SectionPos,boolean)'](WikiSectionPos.of(cPos, secY), sec.hasOnlyAir())
        }

        // Trigger ScalableLux sky-light propagation from above the crater down to the floor
        let topY = Math.min(maxY - 2, center.y + stateObj.r + 4)
        let botY = Math.max(minY + 1, center.y - stateObj.r - 2)
        for (let lx = 0; !(lx >= 16); lx += 2) {
            for (let lz = 0; !(lz >= 16); lz += 2) {
                for (let wy = topY; !(wy < botY); wy -= 8) {
                    mutablePos.set(baseX + lx, wy, baseZ + lz)
                    lightEngine.checkBlock(mutablePos)
                }
            }
        }

        lightEngine.propagateLightSources(cPos)

        let blockPkt = sendBlocks ? new WikiChunkPacket(chunk, lightEngine, null, null) : null
        let lightPkt = new WikiLightPacket(cPos, lightEngine, null, null)

        players.forEach(p => {
            if (!(p.distanceToSqr(cx, cy, cz) > 90000)) {
                if (blockPkt) p.connection.send(blockPkt)
                p.connection.send(lightPkt)
            }
        })
    }

    function flushDirtyChunks(dirtyMap, doRelight) {
        let keys = Object.keys(dirtyMap)
        if (keys.length == 0) return

        let players = level.players
        for (let i = 0; !(i >= keys.length); i++) {
            let key = keys[i]
            let chunk = dirtyMap[key]
            touchedChunksAll[key] = chunk
            chunk.setUnsaved(true)

            if (doRelight) {
                relightChunkAndSend(chunk, players, true)
            } else {
                let packet = new WikiChunkPacket(chunk, lightEngine, null, null)
                players.forEach(p => {
                    if (!(p.distanceToSqr(cx, cy, cz) > 90000)) {
                        p.connection.send(packet)
                    }
                })
            }
        }
    }
    function stepGrowth() {
        try {
            if (myRunId !== (level.server.persistentData.getInt('wiki_tnt_run_id') || 0)) return

            if (stateObj.r > maxRadius) {
                vaporizeUnclaimedItems(level, cx, cy, cz, maxRadius, claimedSet)

                let allKeys = Object.keys(touchedChunksAll)
                let players = level.players
                for (let k = 0; !(k >= allKeys.length); k++) {
                    relightChunkAndSend(touchedChunksAll[allKeys[k]], players, false)
                }

                level.server.scheduleInTicks(10, () => {
                    let p2 = level.players
                    for (let k = 0; !(k >= allKeys.length); k++) {
                        let cPos = touchedChunksAll[allKeys[k]].getPos()
                        let lp = new WikiLightPacket(cPos, lightEngine, null, null)
                        p2.forEach(p => {
                            if (!(p.distanceToSqr(cx, cy, cz) > 90000)) {
                                p.connection.send(lp)
                            }
                        })
                    }
                })

                let dmgBox = new WikiAABB(cx - maxRadius, cy - maxRadius, cz - maxRadius, cx + maxRadius, cy + maxRadius, cz + maxRadius)
                level.getEntities(null, dmgBox).forEach(entity => {
                    if (!entity.isPlayer() || (!entity.isCreative() && !entity.isSpectator())) {
                        let ecx = Math.floor(entity.x) >> 4
                        let ecz = Math.floor(entity.z) >> 4
                        if (!claimedSet[ecx + ',' + ecz]) {
                            entity.attack(level.damageSources().explosion(null, null), 100.0)
                        }
                    }
                })
                return
            }

            if (stateObj.r % 12 == 0) {
                claimedSet = getClaimedChunkSet(level, null)
            }

            let r = stateObj.r
            let rSq = r * r
            let prevR = r - shellStep
            let prevRSq = prevR * prevR

            let outerR = r + 2
            let outerRSq = outerR * outerR

            let deadlineMs = Date.now() + 30
            let dirtyChunks = {}
            let checksSinceClock = 0

            while (!(stateObj.dx > outerR)) {
                let dx = stateObj.dx
                let dxSq = dx * dx
                let worldX = center.x + dx
                let chunkX = worldX >> 4
                let localX = worldX & 15

                while (!(stateObj.dy > outerR)) {
                    let dy = stateObj.dy
                    let worldY = center.y + dy

                    if (!(worldY < minY) && worldY < maxY) {
                        let dxDySq = dxSq + dy * dy
                        let maxZSq = outerRSq - dxDySq

                        if (!(maxZSq < 0)) {
                            let sectionIdx = (worldY >> 4) - minSectionY
                            let localY = worldY & 15

                            let zBound = Math.ceil(Math.sqrt(maxZSq))
                            if (stateObj.dz < -zBound) {
                                stateObj.dz = -zBound
                            }

                            while (!(stateObj.dz > zBound)) {
                                let dz = stateObj.dz
                                let distSq = dxDySq + dz * dz

                                if (distSq > prevRSq && !(distSq > outerRSq)) {
                                    let worldZ = center.z + dz
                                    let chunkZ = worldZ >> 4
                                    let chunkKey = chunkX + ',' + chunkZ

                                    if (!claimedSet[chunkKey]) {
                                        let chunk = dirtyChunks[chunkKey]
                                        if (!chunk) {
                                            chunk = level.getChunk(chunkX, chunkZ)
                                            dirtyChunks[chunkKey] = chunk
                                        }

                                        let section = chunk.getSection(sectionIdx)
                                        if (!section.hasOnlyAir()) {
                                            let localZ = worldZ & 15
                                            let blockState = section.getBlockState(localX, localY, localZ)

                                            if (!blockState.isAir() && blockState.getBlock() != bedrockBlock) {
                                                let inSolidShell = !(distSq > rSq)
                                                if (inSolidShell) {
                                                    if (blockState.hasBlockEntity()) {
                                                        mutablePos.set(worldX, worldY, worldZ)
                                                        chunk.removeBlockEntity(mutablePos)
                                                    }
                                                    section.setBlockState(localX, localY, localZ, airState, false)
                                                } else if (!blockState.getFluidState().isEmpty()) {
                                                    section.setBlockState(localX, localY, localZ, airState, false)
                                                }
                                            }
                                        }
                                    }
                                }

                                stateObj.dz++
                                checksSinceClock++
                                if (checksSinceClock >= 2048) {
                                    checksSinceClock = 0
                                    if (Date.now() >= deadlineMs) {
                                        flushDirtyChunks(dirtyChunks, true)
                                        level.server.scheduleInTicks(1, stepGrowth)
                                        return
                                    }
                                }
                            }
                        }
                    }

                    stateObj.dz = -outerR
                    stateObj.dy++
                }

                stateObj.dy = -outerR
                stateObj.dx++
            }

            flushDirtyChunks(dirtyChunks, true)

            if (r % 8 == 0) {
                vaporizeUnclaimedItems(level, cx, cy, cz, r, claimedSet)
            }

            if (r % 8 == 0) {
                level.server.runCommandSilent('particle minecraft:portal ' + cx + ' ' + cy + ' ' + cz + ' ' + (r * 0.4) + ' ' + (r * 0.4) + ' ' + (r * 0.4) + ' 0.5 60 force')
            }

            stateObj.r += shellStep
            let nextOuterR = stateObj.r + 2
            stateObj.dx = -nextOuterR
            stateObj.dy = -nextOuterR
            stateObj.dz = -nextOuterR

            level.server.scheduleInTicks(1, stepGrowth)
        } catch (e) {
            level.server.tell(Text.red('[WIKI TNT BLAST ERR] ' + e))
        }
    }

    stepGrowth()
}