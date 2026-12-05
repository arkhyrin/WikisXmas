ItemEvents.modification(event => {
    event.modify('benssharks:krill_item', item => {
        item.food = {
            nutrition: 2,
            saturation: 4.0,
            canAlwaysEat: false,
            eatSeconds: 1.6
        };
    });
});
