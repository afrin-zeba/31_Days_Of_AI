export const START = Date.parse('2026-12-01T00:00:00+05:30');
export const DAY = 86_400_000;
// Set false to restore the daily December unlocks after the owner's review.
export const REVIEW_MODE = false;

export function dayCaption(day) {
  const captions = ['Something to ponder', 'Unwrap a new idea', 'Discover something new', 'Find your next aha', 'Open a spark of curiosity', 'Unbox a clever idea', 'A little weekend wonder'];
  return captions[new Date(Date.UTC(2026, 11, day)).getUTCDay()];
}

// shortcut: the browser clock controls access, use a server when content must stay secret.
export function calendarState(now = Date.now(), reviewMode = REVIEW_MODE) {
  const unlockedDays = Math.max(0, Math.min(31, Math.floor((now - START) / DAY) + 1));
  return {
    unlockedDays: reviewMode ? 31 : unlockedDays,
    today: now >= START && now < START + 31 * DAY ? unlockedDays : null,
    nextUnlock: !reviewMode && unlockedDays < 31 ? START + unlockedDays * DAY : null,
  };
}

export function validateDays(days) {
  if (!Array.isArray(days) || days.length !== 31) throw new Error('The calendar needs 31 days.');
  const seen = new Set();
  for (const entry of days) {
    if (!entry || !Number.isInteger(entry.day) || entry.day < 1 || entry.day > 31 || seen.has(entry.day)) {
      throw new Error('Day numbers must be unique integers from 1 to 31.');
    }
    seen.add(entry.day);
    const pending = entry.title === null;
    if (!pending && (typeof entry.title !== 'string' || !entry.title.trim())) throw new Error('A topic needs a title.');
    if (!Array.isArray(entry.summary) || !Array.isArray(entry.resources)) throw new Error('Invalid topic content.');
    if (pending && (entry.summary.length || entry.resources.length)) throw new Error('Pending topics must have empty content.');
    if (!pending && (entry.summary.length !== 2 || entry.summary.some(line => typeof line !== 'string' || !line.trim()))) {
      throw new Error('Write two short summary lines for each topic.');
    }
    if (!pending && (entry.resources.length < 2 || entry.resources.length > 3 || entry.resources.filter(resource => resource?.format === 'Article').length !== 1 || entry.resources.some(resource => !['Article', 'Video'].includes(resource?.format)))) {
      throw new Error('Add one article and one or two videos per topic.');
    }
    if ((!pending && !Array.isArray(entry.prerequisites)) || (pending && entry.prerequisites !== undefined && (!Array.isArray(entry.prerequisites) || entry.prerequisites.length))) {
      throw new Error('Every topic needs a prerequisites list; pending topics must leave it empty.');
    }
    if (!pending) {
      if (!Number.isInteger(entry.minutes) || entry.minutes < 45 || entry.minutes > 60) throw new Error('Lessons must fit within 45–60 minutes.');
      if (['phase', 'scope'].some(key => typeof entry[key] !== 'string' || !entry[key].trim())) throw new Error('Every lesson needs a phase and learning scope.');
      if (!Array.isArray(entry.intro) || entry.intro.length < 6 || entry.intro.length > 7 || entry.intro.some(line => typeof line !== 'string' || !line.trim())) {
        throw new Error('Every topic needs a 6–7 line introduction.');
      }
      if (!Array.isArray(entry.questions) || entry.questions.length < 3 || entry.questions.length > 5 || entry.questions.some(check => !check || ['question', 'answer'].some(key => typeof check[key] !== 'string' || !check[key].trim()))) {
        throw new Error('Every topic needs 3–5 knowledge checks with answers.');
      }
    }
    for (const resource of entry.resources) {
      if (!resource || ['title', 'publisher', 'format', 'url'].some(key => typeof resource[key] !== 'string' || !resource[key].trim())) {
        throw new Error('Every resource needs a title, publisher, format, and URL.');
      }
      if (!['Article', 'Video'].includes(resource.format)) throw new Error('Unsupported resource format.');
      if (typeof resource.focus !== 'string' || !resource.focus.trim()) throw new Error('Every resource needs reading or viewing guidance.');
      if (new URL(resource.url).protocol !== 'https:') throw new Error('Resource URLs must use HTTPS.');
    }
    for (const prerequisite of entry.prerequisites ?? []) {
      if (!prerequisite || ['concept', 'title', 'publisher', 'url', 'focus'].some(key => typeof prerequisite[key] !== 'string' || !prerequisite[key].trim())) {
        throw new Error('Every prerequisite needs a concept, title, publisher, URL, and viewing guidance.');
      }
      const url = new URL(prerequisite.url);
      if (url.protocol !== 'https:' || !['youtube.com', 'www.youtube.com', 'm.youtube.com', 'youtu.be'].includes(url.hostname)) {
        throw new Error('Prerequisite videos must use an HTTPS YouTube URL.');
      }
    }
  }
  return days;
}
