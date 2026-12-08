LootJS.modifiers(event => {
  event.addEntityModifier('block_factorys_bosses:sandworm')
    .addLoot('cataclysm:necklace_of_the_desert')

  event.addEntityModifier('draconicevolution:draconic_guardian')
    .addLoot(LootEntry.of('draconicevolution:chaos_shard', 5))
})


function placeChaoticAltar(level, pos) {
  let block = level.getBlock(pos)
  block.set('custommachinery:custom_machine_block', { machine: 'custommachinery:dimension_altar' })

  let be = block.entity
  if (be) {
    be.persistentData.putBoolean('unbreakableAltar', true)
    let tank = be.getComponentManager().getComponentHandler('custommachinery:fluid').orElse(null)
    if (tank) {
      let comp = tank.getComponentById('altar_fluid').orElse(null)
      if (comp) {
        comp.setFluidStack(Fluid.of('dimensionalaltar:chaotic_liquid', 1000))
      }
    }
  }
}

EntityEvents.spawned('draconicevolution:draconic_guardian', event => {
  const { entity, level } = event
  if (entity.persistentData.getBoolean('chaoticAltarPlaced')) return
  entity.persistentData.putBoolean('chaoticAltarPlaced', true)

  let pos = entity.blockPosition()

  for (let dx = -5; dx <= 5; dx++) {
    for (let dy = -25; dy <= 5; dy++) {
      for (let dz = -5; dz <= 5; dz++) {
        let scanPos = pos.offset(dx, dy, dz)
        if (String(level.getBlock(scanPos).getId()) == 'draconicevolution:chaos_crystal') {
          level.getBlock(scanPos).set('minecraft:obsidian')
        }
      }
    }
  }

  let groundPos = pos
  for (let dy = 0; dy <= 25; dy++) {
    let check = pos.below(dy)
    if (!level.getBlockState(check).isAir()) {
      groundPos = check.above()
      break
    }
  }

  placeChaoticAltar(level, groundPos)

  let list = level.persistentData.getList('chaoticAltars', 10)
  let key = `${groundPos.x},${groundPos.y},${groundPos.z}`
  let exists = false
  for (let i = 0; i < list.size(); i++) {
    if (list.getCompound(i).getString('key') == key) {
      exists = true
      break
    }
  }
  if (!exists) {
    let tag = NBT.compoundTag()
    tag.putString('key', key)
    tag.putInt('x', groundPos.x)
    tag.putInt('y', groundPos.y)
    tag.putInt('z', groundPos.z)
    list.add(tag)
    level.persistentData.put('chaoticAltars', list)
  }
})

BlockEvents.broken('custommachinery:custom_machine_block', event => {
  const { block, player } = event
  if (player && player.isCreative()) return

  let be = block.entity
  if (be && be.persistentData.getBoolean('unbreakableAltar')) {
    event.cancel()
  }
})

LevelEvents.tick(event => {
  const { level } = event
  if (level.isClientSide() || level.time % 20 !== 0) return

  let list = level.persistentData.getList('chaoticAltars', 10)
  for (let i = 0; i < list.size(); i++) {
    let entry = list.getCompound(i)
    let pos = BlockPos.containing(entry.getInt('x'), entry.getInt('y'), entry.getInt('z'))
    if (!level.isLoaded(pos)) continue

    let block = level.getBlock(pos)
    if (String(block.getId()) != 'custommachinery:custom_machine_block') {
      placeChaoticAltar(level, pos)
    }
  }
})
