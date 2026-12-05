ServerEvents.commandRegistry(event => {
    var Commands = event.commands
    event.register(
        Commands.literal('killjohnwiki')
            .requires(src => src.hasPermission(2))
            .executes(ctx => {
                var server = ctx.source.server
                var count = 0
                server.getAllLevels().forEach(level => {
                    level.getEntities().forEach(entity => {
                        if (entity.type === 'kubejs:john_wiki') {
                            entity.persistentData.putFloat('realHp', 0.0)
                            entity.discard()
                            count++
                        }
                    })
                })
                ctx.source.sendSuccess(Text.of('Removed ' + count + ' John Wiki entity(s).').green(), true)
                return count
            })
    )
})
