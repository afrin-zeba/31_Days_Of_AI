import { calendarState, dayCaption, REVIEW_MODE, validateDays } from './calendar.mjs';
import { setupFestiveEffects } from './festive.mjs';

setupFestiveEffects();

const grid = document.querySelector('#calendar-grid');
const status = document.querySelector('#calendar-status');
const dialog = document.querySelector('#resource-dialog');
document.querySelector('#access-note').textContent = REVIEW_MODE ? 'REVIEW PREVIEW · ALL 31 DAYS OPEN' : 'OPENS DAILY AT MIDNIGHT · IST';
const artwork = ['snowflake', 'gift', 'star', 'bow', 'pine', 'bauble', 'snowflake', 'candle', 'star', 'gift', 'bow', 'pine', 'snowflake', 'star', 'bauble', 'candle', 'gift', 'snowflake', 'pine', 'bow', 'star', 'gift', 'bauble', 'snowflake', 'candle', 'star', 'bow', 'pine', 'gift', 'snowflake', 'star'];
let entries = [];
let renderedState = '';
let unlockTimer;
let dialogTrigger;

function alignCards() {
  // Measure natural content separately from the space reserved across all cards.
  const dateHeight = Math.max(0, ...[...grid.querySelectorAll('.back-date-text')].map(node => node.offsetHeight));
  const titleHeight = Math.max(0, ...[...grid.querySelectorAll('.topic-link')].map(node => node.offsetHeight));
  const summaryHeight = Math.max(0, ...[...grid.querySelectorAll('.day-summary')].map(node => [...node.children].reduce((height, line) => height + line.offsetHeight, 0)));
  // Leave room for fractional line heights rounded by offsetHeight.
  grid.style.setProperty('--topic-date-height', `${dateHeight + 1}px`);
  grid.style.setProperty('--topic-title-height', `${titleHeight + 1}px`);
  grid.style.setProperty('--topic-summary-height', `${summaryHeight + 2}px`);
}

let measuredGridWidth;
new ResizeObserver(([entry]) => {
  if (entry.contentRect.width !== measuredGridWidth) {
    measuredGridWidth = entry.contentRect.width;
    alignCards();
  }
}).observe(grid);

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function art(name) {
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('aria-hidden', 'true');
  svg.setAttribute('class', `day-art ${name}`);
  const use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
  use.setAttribute('href', `assets/decor.svg#${name}`);
  svg.append(use);
  return svg;
}

function openResources(entry, trigger) {
  if (entry.day > calendarState().unlockedDays || !entry.title) return;
  dialogTrigger = trigger;
  document.querySelector('#resource-day').textContent = `DECEMBER ${entry.day} · YOUR DAILY DISCOVERY`;
  document.querySelector('#resource-title').textContent = entry.title;
  document.querySelector('#lesson-meta').textContent = `${entry.phase} · ${entry.minutes} minutes total`;
  document.querySelector('#resource-summary').replaceChildren(element('p', '', entry.intro.join(' ')));
  document.querySelector('#prerequisite-hint').textContent = entry.prerequisites.length
    ? 'New to these concepts? Watch these refreshers first. They add to the lesson time.'
    : 'No prerequisites needed for this topic.';
  document.querySelector('#prerequisite-list').replaceChildren(...entry.prerequisites.map(prerequisite => {
    const item = element('li');
    const link = element('a', 'resource-link');
    link.href = prerequisite.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(element('small', '', `${prerequisite.concept.toUpperCase()} · YOUTUBE · ${prerequisite.publisher}`), element('strong', '', prerequisite.title), element('span', 'resource-focus', prerequisite.focus));
    item.append(link);
    return item;
  }));
  document.querySelector('#resource-list').replaceChildren(...entry.resources.map(resource => {
    const item = element('li');
    const link = element('a', 'resource-link');
    link.href = resource.url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.append(element('small', '', `${resource.format.toUpperCase()} · ${resource.publisher}`), element('strong', '', resource.title));
    if (resource.focus) link.append(element('span', 'resource-focus', resource.focus));
    item.append(link);
    return item;
  }));
  document.querySelector('#knowledge-check-list').replaceChildren(...entry.questions.map(check => {
    const detail = element('details', 'knowledge-check');
    detail.append(element('summary', '', check.question), element('p', '', check.answer));
    return detail;
  }));
  dialog.showModal();
  dialog.scrollTop = 0;
  document.body.style.overflow = 'hidden';
}

function makeDay(entry, state) {
  const locked = entry.day > state.unlockedDays;
  const today = entry.day === state.today;
  const card = element('article', `day${locked ? ' is-locked' : ''}${today ? ' is-today' : ''}${!locked && entry.title ? ' has-topic' : ''}`);
  card.setAttribute('aria-label', `December ${entry.day}${today ? ', today' : ''}${locked ? ', locked' : ''}`);
  const inner = element('div', 'day-inner');
  const front = element('button', 'day-front');
  front.type = 'button';
  front.disabled = locked;
  front.setAttribute('aria-label', locked ? `December ${entry.day}. Opens December ${entry.day}, midnight India time.` : `Open December ${entry.day}${today ? ', today' : ''}`);
  front.setAttribute('aria-expanded', 'false');
  front.setAttribute('aria-controls', `day-${entry.day}-reveal`);
  front.append(element('span', 'day-number', String(entry.day).padStart(2, '0')), art(artwork[entry.day - 1]), element('span', 'day-label', locked ? `Opens Dec ${entry.day}` : dayCaption(entry.day)));
  const back = element('div', 'day-back');
  back.id = `day-${entry.day}-reveal`;
  back.inert = true;
  back.setAttribute('aria-hidden', 'true');
  const date = element('p', 'back-date');
  date.append(element('span', 'back-date-text', `DECEMBER ${String(entry.day).padStart(2, '0')}${!locked && entry.title ? ` · ${entry.minutes} MIN` : ''}`));
  back.append(date);
  let firstControl;
  // Future topics stay out of the rendered DOM; static source files remain inspectable.
  if (!locked && entry.title) {
    const topic = element('button', 'topic-link', entry.title);
    const heading = element('div', 'topic-heading');
    heading.append(topic);
    topic.type = 'button';
    topic.setAttribute('aria-haspopup', 'dialog');
    topic.addEventListener('click', () => openResources(entry, topic));
    const summary = element('p', 'day-summary');
    summary.append(...entry.summary.map(line => element('span', '', line)));
    const explore = element('button', 'explore-topic', 'Explore topic');
    explore.type = 'button';
    explore.setAttribute('aria-label', `Explore ${entry.title}`);
    explore.setAttribute('aria-haspopup', 'dialog');
    explore.addEventListener('click', () => openResources(entry, explore));
    back.append(heading, summary, explore);
    firstControl = topic;
  } else if (!locked) {
    back.append(element('p', 'pending-title', 'Topic coming soon'), element('p', 'pending-copy', 'A little learning is on its way. Check back soon.'));
  }
  const close = element('button', 'flip-close', 'Close this day');
  close.type = 'button';
  back.append(close);
  front.addEventListener('click', () => {
    if (entry.day > calendarState().unlockedDays) { render(); return; }
    card.classList.add('is-open');
    front.setAttribute('aria-expanded', 'true');
    back.inert = false;
    back.removeAttribute('aria-hidden');
    (firstControl || close).focus({ preventScroll: true });
    front.inert = true;
    front.setAttribute('aria-hidden', 'true');
  });
  close.addEventListener('click', () => {
    card.classList.remove('is-open');
    front.inert = false;
    front.removeAttribute('aria-hidden');
    front.setAttribute('aria-expanded', 'false');
    front.focus({ preventScroll: true });
    back.inert = true;
    back.setAttribute('aria-hidden', 'true');
  });
  inner.append(front, back);
  card.append(inner);
  return card;
}

function render() {
  clearTimeout(unlockTimer);
  const state = calendarState();
  const stateKey = `${state.unlockedDays}-${state.today}`;
  if (stateKey !== renderedState) {
    // Preserve opened dates and focus when midnight adds a newly available day.
    const openDays = new Set([...grid.querySelectorAll('.is-open')].map(card => card.dataset.day));
    const activeDay = document.activeElement.closest('.day')?.dataset.day;
    const activeClass = document.activeElement.className;
    const blank = () => { const node = element('div', 'empty-day'); node.setAttribute('aria-hidden', 'true'); return node; };
    const cards = entries.map(entry => {
      const card = makeDay(entry, state);
      card.dataset.day = String(entry.day);
      if (openDays.has(String(entry.day)) && entry.day <= state.unlockedDays) {
        card.classList.add('is-open');
        const front = card.querySelector('.day-front');
        const back = card.querySelector('.day-back');
        front.inert = true;
        front.setAttribute('aria-hidden', 'true');
        front.setAttribute('aria-expanded', 'true');
        back.inert = false;
        back.removeAttribute('aria-hidden');
      }
      return card;
    });
    grid.replaceChildren(blank(), ...cards, blank(), blank(), blank());
    alignCards();
    if (activeDay && ['day-front', 'topic-link', 'explore-topic', 'flip-close'].includes(activeClass)) {
      grid.querySelector(`[data-day="${activeDay}"] .${activeClass}`)?.focus({ preventScroll: true });
    }
    if (dialog.open && dialogTrigger) {
      const day = dialogTrigger.closest('.day')?.dataset.day;
      dialogTrigger = grid.querySelector(`[data-day="${day}"] .${dialogTrigger.className}`);
    }
    status.textContent = `${state.unlockedDays} of 31 dates available.`;
    renderedState = stateKey;
  }
  if (state.nextUnlock) unlockTimer = setTimeout(render, Math.min(state.nextUnlock - Date.now() + 50, 2_147_483_647));
}

document.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  const bounds = dialog.getBoundingClientRect();
  if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
});
dialog.addEventListener('close', () => {
  document.body.style.overflow = '';
  dialogTrigger?.focus({ preventScroll: true });
});

try {
  const response = await fetch('./days.json');
  if (!response.ok) throw new Error(`Calendar request failed (${response.status}).`);
  entries = validateDays(await response.json()).sort((a, b) => a.day - b.day);
  render();
  window.addEventListener('focus', render);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) render(); });
} catch (error) {
  console.error(error);
  status.textContent = 'The calendar couldn’t load. Please try again.';
  const message = element('p', 'load-error', 'A little hiccup loading your discoveries. ');
  const retry = element('a', '', 'Reload the calendar');
  retry.href = location.href;
  message.append(retry);
  grid.replaceChildren(message);
} finally {
  grid.setAttribute('aria-busy', 'false');
}

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const decorations = [...document.querySelectorAll('[data-parallax]')];
let frame;
function parallax() {
  if (motion.matches || frame) return;
  frame = requestAnimationFrame(() => {
    for (const node of decorations) node.style.transform = `translateY(${Math.min(scrollY, 2000) * Number(node.dataset.parallax)}px)`;
    frame = null;
  });
}
window.addEventListener('scroll', parallax, { passive: true });
motion.addEventListener('change', () => {
  if (motion.matches) decorations.forEach(node => node.style.removeProperty('transform'));
  else parallax();
});
parallax();
