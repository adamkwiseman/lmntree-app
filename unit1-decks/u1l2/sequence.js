// Presentation only: the shared runtime still owns all answers, round order and audio.
const STYLES = new Map([['letter-next', 'letters'], ['count-next', 'numbers']]);

function node(doc, tag, className, text) {
  const out = doc.createElement(tag);
  if (className) out.className = className;
  if (text !== undefined) out.textContent = text;
  return out;
}

export function decorateSequence(id, phase, section) {
  const style = STYLES.get(id);
  if (!style) return;
  const doc = section.ownerDocument;
  section.classList.add('u1l2-sequence', 'u1l2-sequence--' + style);
  section.dataset.seqPhase = phase;
  section.querySelector('.headline')?.classList.add('seq-title');
  if (phase==='intro') {
    const sample=node(doc,'div','seq-intro-art');
    sample.setAttribute('aria-hidden','true');
    sample.append(node(doc,'span','seq-intro-tag','EXAMPLE'));
    const cards=node(doc,'div','seq-intro-cards');
    for (const label of (style==='letters'?['A','B','?']:['1','2','?'])) cards.append(node(doc,'span','seq-intro-card',label));
    sample.append(cards);
    section.querySelector('.intro-prompt')?.after(sample);
  }
  if (phase !== 'question') return;

  // Retain the underlying prompt as one screen-reader sentence. The printed
  // slots are an aria-hidden decoration, not a second set of controls.
  const prompt = section.querySelector('.prompt');
  if (prompt) {
    const text = prompt.textContent;
    const tokens = text.split(',').map(x => x.trim());
    if (tokens.length > 1 && tokens.every(x => /^[A-Z]$|^\d{1,2}$|^_+$/u.test(x))) {
      const read = node(doc, 'span', 'seq-sr', text.replace(/_+/, 'blank'));
      const slots = node(doc, 'span', 'seq-slots');
      slots.setAttribute('aria-hidden', 'true');
      for (const token of tokens) {
        const blank = /^_+$/u.test(token);
        slots.append(node(doc, 'span', 'seq-slot' + (blank ? ' seq-slot--blank' : ''), blank ? '?' : token));
      }
      prompt.closest('.sentence-line')?.classList.add('seq-strip');
      prompt.replaceChildren(read, slots);
    }
  }

  const answers = section.querySelector('.answer-pick')?.closest('.row');
  if (!answers) return;
  answers.classList.add('seq-options');
  answers.setAttribute('role', 'group');
  answers.setAttribute('aria-label', style === 'letters' ? 'Letter choices' : 'Number choices');
  const label = node(doc, 'h3', 'seq-options-title', style === 'letters' ? 'Tap a letter' : 'Tap a number');
  answers.before(label);
  for (const choice of answers.querySelectorAll('.choice')) {
    const pick = choice.querySelector('.answer-pick');
    const listen = choice.querySelector('button:not(.answer-pick)');
    if (pick && listen) listen.setAttribute('aria-label', 'Hear ' + pick.textContent.trim());
  }
}
