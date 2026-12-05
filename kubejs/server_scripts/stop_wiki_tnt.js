ServerEvents.commandRegistry(event => {
    const { commands: Commands } = event
    event.register(
        Commands.literal('stopwikitnt')
            .requires(s => s.hasPermission(2))
            .executes(ctx => {
                let server = ctx.source.server
                let nextId = (server.persistentData.getInt('wiki_tnt_run_id') || 0) + 1
                server.persistentData.putInt('wiki_tnt_run_id', nextId)
                ctx.source.sendSuccess(Text.green('Stopped all active WIKI TNT explosions!'), true)
                return 1
            })
    )
})
