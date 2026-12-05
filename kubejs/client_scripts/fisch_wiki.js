const $RenderPlayerEvent = Java.loadClass('net.neoforged.neoforge.client.event.RenderPlayerEvent$Pre')
const $Axis = Java.loadClass('com.mojang.math.Axis')

NativeEvents.onEvent($RenderPlayerEvent, event => {
  const player = event.entity
  if (!player) return

  const isHolding = player.mainHandItem.id == 'kubejs:fisch_wiki' || player.offHandItem.id == 'kubejs:fisch_wiki'

  if (isHolding) {
    let angle = ((player.tickCount + event.partialTick) * 15) % 360
    event.poseStack.mulPose($Axis.YP.rotationDegrees(angle))
  }
})

const Minecraft = Java.loadClass('net.minecraft.client.Minecraft')
const ConfirmLinkScreen = Java.loadClass('net.minecraft.client.gui.screens.ConfirmLinkScreen')

ItemEvents.firstRightClicked('kubejs:fisch_wiki', event => {
    const minecraft = Minecraft.getInstance()

    ConfirmLinkScreen.confirmLinkNow(
        minecraft.screen,
        'https://fischipedia.org/wiki/Toilet_Fish',
        false
    )
})

ItemEvents.modifyTooltips(event => {
    event.add('kubejs:wiki_tnt', [
        Text.darkPurple('Wanna Gamble ? :)'),
        Text.green('50% Nothing Happens :D '),
        Text.darkRed('50% Draconic Sun Explosion Hole in your back yard.')
    ])
})
var FL_Vec3 = Java.loadClass('net.minecraft.world.phys.Vec3')

function isInFischLiquid(player) {
    if (!player || player.isSpectator()) return false
    var level = player.level
    var bx = Math.floor(player.x)
    var bz = Math.floor(player.z)
    var b0 = String(level.getBlock(bx, Math.floor(player.y), bz).id)
    var b1 = String(level.getBlock(bx, Math.floor(player.y + 0.5), bz).id)
    var b2 = String(level.getBlock(bx, Math.floor(player.y + 1.2), bz).id)
    return b0 === 'kubejs:fisch_liquid' || b1 === 'kubejs:fisch_liquid' || b2 === 'kubejs:fisch_liquid'
}

NativeEvents.onEvent('net.neoforged.neoforge.client.event.MovementInputUpdateEvent', event => {
    var player = event.entity
    if (!isInFischLiquid(player)) return

    var input = event.input
    input.forwardImpulse = input.forwardImpulse * 0.45
    input.leftImpulse = input.leftImpulse * 0.45

    var dm = player.deltaMovement
    player.setDeltaMovement(new FL_Vec3(dm.x() * 0.55, dm.y(), dm.z() * 0.55))
})

ClientEvents.tick(event => {
    var player = event.player
    if (!isInFischLiquid(player)) return

    var dm = player.deltaMovement
    var vy = dm.y() > 0 ? Math.min(dm.y() * 0.12, 0.032) : Math.max(-0.08, dm.y() - 0.025)
    player.setDeltaMovement(new FL_Vec3(dm.x(), vy, dm.z()))
})
