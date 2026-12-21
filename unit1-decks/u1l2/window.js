export function decorateWindow(phase, section) {
  section.classList.add('window-board');
  section.dataset.windowPhase = phase;
  const scene = section.querySelector('.scene');
  if (scene) {
    const rail = scene.querySelector(':scope > .row');
    if (rail) {
      rail.classList.add('window-spot-list');
      rail.setAttribute('role', 'group');
      rail.setAttribute('aria-label', phase === 'question' ? 'Picture spots as buttons' : 'Hear words from the picture');
      if (phase === 'explore') rail.querySelectorAll('button').forEach(button => {
        const value = button.textContent, onset = value.match(/^(the )?(sh|ch|th|wh|.)(.*)$/i);
        if (!onset) return;
        // Keep the entire label in one flex item so its highlighted first
        // sound stays attached to the word, not spaced out by the button gap.
        const word = document.createElement('span'), first = document.createElement('b');
        word.className = 'window-spot-word';
        first.textContent = onset[2];
        word.append(onset[1] || '', first, onset[3]);
        button.replaceChildren(word);
        button.setAttribute('aria-label', value);
      });
    }
    const picture = scene.querySelector('.art');
    picture?.setAttribute('role', 'group');
    picture?.setAttribute('aria-label', 'Spots in the airplane picture');
    scene.querySelectorAll('.hotspot').forEach(button => { button.dataset.spotNumber = button.textContent; });
  }
  const strip = section.querySelector(':scope > .sentence-line');
  if (strip) {
    strip.classList.add('window-listening-strip');
    const tools = document.createElement('div');
    tools.className = 'window-tools';
    const listen = section.querySelector('.question-listen');
    const translate = strip.querySelector('.globe');
    if (listen) tools.append(listen);
    if (translate) tools.append(translate);
    if (tools.children.length) strip.append(tools);
  } else {
    section.querySelector(':scope > .intro-prompt')?.classList.add('window-intro-copy');
  }
}
