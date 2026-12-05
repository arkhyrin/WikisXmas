ItemEvents.modifyTooltips(event => {
  event.modify('kubejs:wiki_staff', tooltip => {
    tooltip.dynamic('kubejs:wiki_staff_gradient');
  });
});

ItemEvents.dynamicTooltips('kubejs:wiki_staff_gradient', event => {
  let nameStr = 'Wiki Staff';
  let animatedName = Text.empty();
  let time = Date.now() / 300;

  for (let i = 0; i < nameStr.length; i++) {
    let wave = (Math.sin(time - i * 0.5) + 1) / 2;
    let shade = Math.round(43 + wave * (255 - 43));
    let hex = (shade << 16) | (shade << 8) | shade;
    animatedName.append(Text.of(nameStr[i]).color(hex).bold());
  }

  event.lines.set(0, animatedName);

  let playerName = (typeof Client !== 'undefined' && Client.player) ? Client.player.name.string : 'Player';

  let lines = [
    'Hi ' + playerName + ' Congratulations on passing the Wiki Editor application, there are just a few things to go through of what we expect from you.',
    'Respectful Conduct:',
    '- Being a Wiki Editor does not mean you are superior to anyone, in any way. Be respectful to everyone.',
    '- Teamwork is expected to be a major part of working on the Wiki, getting along well with your peers is essential...'
  ];

  for (let i = 0; i < lines.length; i++) {
    event.lines.add(i + 1, Text.of(lines[i]).white().italic().font('kubejs:font'));
  }
});
