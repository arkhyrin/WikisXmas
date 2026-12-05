const disabledItems = [
    'extendedae_plus:c-h716',
    'extendedae_plus:fish_dan_',
    'extendedae_plus:_leng',
    'extendedae_plus:xbai',
    'extendedae:mddyue', 
    'extendedae:fishbig'
]

const disabledRecipes = []

const disabledMods = []

ServerEvents.recipes(event => {
    disabledRecipes.forEach(id => {
        event.remove({ id: id })
    })

    disabledMods.forEach(mod => {
        event.remove({ mod: mod })
    })
})

RecipeViewerEvents.removeEntries('item', event => {
    disabledItems.forEach(id => {
        event.remove(id)
    })
})

PlayerEvents.chat(event => {
  if (event.message.toLowerCase().includes('bald')) {
    event.server.scheduleInTicks(2, () => {
      event.server.tell('[Server] Mochi is bald.')
    })
  }
})