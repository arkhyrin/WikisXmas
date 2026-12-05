var JW_Client = Client.getInstance()
var JW_BossBarTex = ID.mc('kubejs:textures/gui/john_wiki_bossbar_animated.png')

var JW_TEX_W = 256
var JW_TEX_H = 24
var JW_FRAME_COUNT = 27
var JW_TICKS_PER_FRAME = 2

NativeEvents.onEvent('net.neoforged.neoforge.client.event.RenderGuiLayerEvent$Post', event => {
    if (String(event.name) !== 'minecraft:boss_overlay') return
    if (!JW_Client.level || !JW_Client.player) return
    if (JW_Client.options.hideGui) return

    var jw = null
    var bestDistSq = 2304
    JW_Client.level.entitiesForRendering().forEach(e => {
        if (String(e.type) === 'kubejs:john_wiki' && e.isAlive()) {
            var dSq = e.distanceToSqr(JW_Client.player)
            if (dSq <= bestDistSq) {
                bestDistSq = dSq
                jw = e
            }
        }
    })
    if (!jw) return

    var gfx = event.guiGraphics
    var screenW = gfx.guiWidth()
    var x = Math.floor((screenW - JW_TEX_W) / 2)
    var y = 4

    var pct = Math.max(0.0, Math.min(1.0, jw.health / jw.maxHealth))

    var rows = [
        { dy: 6,  inset: 58, w: 140, h: 2, bg: (0xEE0D0202 | 0), fg: (0xFF4D0505 | 0) },
        { dy: 8,  inset: 38, w: 180, h: 2, bg: (0xEE0B0101 | 0), fg: (0xFF400303 | 0) },
        { dy: 10, inset: 22, w: 212, h: 4, bg: (0xEE090101 | 0), fg: (0xFF330202 | 0) },
        { dy: 14, inset: 38, w: 180, h: 2, bg: (0xEE070000 | 0), fg: (0xFF280101 | 0) },
        { dy: 16, inset: 58, w: 140, h: 2, bg: (0xEE050000 | 0), fg: (0xFF1F0000 | 0) }
    ]

    rows.forEach(r => {
        var rx = x + r.inset
        var ry = y + r.dy
        gfx.fill(rx, ry, rx + r.w, ry + r.h, r.bg)
        var fillW = Math.floor(r.w * pct)
        if (fillW > 0) {
            gfx.fill(rx, ry, rx + fillW, ry + r.h, r.fg)
        }
    })

    var frame = Math.floor(JW_Client.level.time / JW_TICKS_PER_FRAME) % JW_FRAME_COUNT
    var vOffset = frame * JW_TEX_H
    var totalTexH = JW_TEX_H * JW_FRAME_COUNT

    gfx.blit(JW_BossBarTex, x, y, 0, vOffset, JW_TEX_W, JW_TEX_H, JW_TEX_W, totalTexH)
})