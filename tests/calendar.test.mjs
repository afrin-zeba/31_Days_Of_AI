import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { calendarState, dayCaption, REVIEW_MODE, validateDays, START, DAY } from '../site/calendar.mjs';

const days = JSON.parse(await readFile(new URL('../site/days.json', import.meta.url)));
assert.equal(validateDays(days).length, 31);
const curriculum = await readFile(new URL('../content/AI_Advent_Calendar_December_2026.md', import.meta.url), 'utf8');
const originalNotes = JSON.parse(await readFile(new URL('../content/lesson-notes.json', import.meta.url)));
const rows = [...curriculum.matchAll(/^\| (\d{2}) \| ([^|]+) \| ([^|]+) \| (\d+) min \|$/gm)];
const originalByTitle = new Map(rows.map(row => [row[2].trim(), row]));
const expectedTitles = [
  'Neural Networks & Learning', 'Transformer Architecture', 'Tokenization', 'Embeddings & Vector Mathematics', 'LLM Sampling',
  'GPU Architecture for AI', 'LLM Inference & KV Caching', 'Model Quantization', 'Mixture of Experts (MoE)',
  'LLM Fine-Tuning & SFT', 'LoRA, QLoRA & PEFT', 'RLHF & DPO', 'GRPO & RLVR', 'Knowledge Distillation',
  'FastAPI for AI Applications', 'Structured Outputs & Function Calling', 'RAG Internals & Vector Databases',
  'Advanced Retrieval & Reranking', 'LLM Evals & Benchmarking', 'Multimodal & Voice AI',
  'Model Context Protocol (MCP)', 'Agentic Design Patterns', 'Context Engineering & Agent Memory', 'Harness Engineering',
  'Agentic Evals', 'AI Observability & LLMOps', 'Prompt Injection & Jailbreaking', 'AI Guardrails',
  'Agentic AI & MCP Security', 'Data Poisoning & AI Supply Chain Security', 'AI Red Teaming',
];
assert.equal(rows.length, 31);
assert.equal(originalByTitle.size, 31);
assert.deepEqual(days.map(entry => entry.title), expectedTitles);
assert.equal(days.reduce((total, entry) => total + entry.minutes, 0), 1765);
assert.equal(days.reduce((total, entry) => total + entry.resources.length, 0), 63);
assert.deepEqual(days[0].resources.map(resource => resource.format), ['Video', 'Video', 'Article']);
assert.equal(days[0].resources[1].url, 'https://youtu.be/IHZwWFHWa-w?si=uMuTFWyX8iwkhXer');
assert.equal(days[0].resources[2].url, 'https://www.ibm.com/think/topics/neural-networks');
assert.equal(days[2].resources.find(resource => resource.format === 'Video').url, 'https://youtu.be/tOMjTCO0htA?si=cb1H_iR3Fgb_EaOc');
assert.deepEqual([...new Set(days.map(entry => entry.phase))].map(phase => days.filter(entry => entry.phase === phase).length), [6, 8, 6, 6, 5]);
for (const [index, entry] of days.entries()) {
  const row = originalByTitle.get(entry.title);
  assert.ok(row, `Missing original topic: ${entry.title}`);
  assert.equal(entry.day, index + 1);
  assert.equal(entry.scope, row[3].trim());
  assert.equal(entry.minutes, Number(row[4]));
  assert.ok(entry.intro.length >= 6 && entry.intro.length <= 7);
  assert.ok(entry.intro.every(line => typeof line === 'string' && line.trim()));
  assert.deepEqual(entry.questions, originalNotes.find(note => note.title === entry.title).lesson.questions);
  assert.ok(entry.resources.every(resource => resource.focus?.trim()));
  assert.equal(entry.resources.filter(resource => resource.format === 'Article').length, 1);
  assert.ok([1, 2].includes(entry.resources.filter(resource => resource.format === 'Video').length));
  assert.ok(entry.resources.every(resource => !/arxiv\.org|\.pdf(?:[?#]|$)/i.test(resource.url)));
  assert.ok(Array.isArray(entry.prerequisites));
  const videoId = url => { const parsed = new URL(url); return parsed.hostname === 'youtu.be' ? parsed.pathname.slice(1) : parsed.searchParams.get('v'); };
  const mainVideos = new Set(entry.resources.filter(resource => resource.format === 'Video').map(resource => videoId(resource.url)));
  assert.ok(entry.prerequisites.every(prerequisite => !mainVideos.has(videoId(prerequisite.url))));
}
assert.ok(days[0].prerequisites.length > 0, 'Day 1 needs beginner background.');
const noPrerequisites = structuredClone(days); noPrerequisites[0].prerequisites = [];
assert.equal(validateDays(noPrerequisites)[0].prerequisites.length, 0);
assert.equal(new Set(Array.from({ length: 7 }, (_, index) => dayCaption(index + 1))).size, 7);
for (let day = 1; day <= 24; day++) assert.equal(dayCaption(day), dayCaption(day + 7));
assert.equal(dayCaption(7), 'Unwrap a new idea'); // December 7, 2026 is Monday.
assert.equal(calendarState(START).unlockedDays, REVIEW_MODE ? 31 : 1);
assert.deepEqual(calendarState(START - 1, true), { unlockedDays: 31, today: null, nextUnlock: null });
assert.deepEqual(calendarState(START, true), { unlockedDays: 31, today: 1, nextUnlock: null });
assert.equal(calendarState(START + 14 * DAY, true).unlockedDays, 31);
const scheduledState = now => calendarState(now, false);
assert.deepEqual(scheduledState(START - 1), { unlockedDays: 0, today: null, nextUnlock: START });
assert.deepEqual(scheduledState(START), { unlockedDays: 1, today: 1, nextUnlock: START + DAY });
assert.equal(scheduledState(Date.parse('2026-11-30T18:30:00Z')).unlockedDays, 1);
assert.equal(scheduledState(START + 14 * DAY - 1).unlockedDays, 14);
assert.equal(scheduledState(START + 14 * DAY).unlockedDays, 15);
assert.equal(scheduledState(START + 30 * DAY - 1).unlockedDays, 30);
assert.deepEqual(scheduledState(START + 30 * DAY), { unlockedDays: 31, today: 31, nextUnlock: null });
assert.deepEqual(scheduledState(START + 31 * DAY), { unlockedDays: 31, today: null, nextUnlock: null });
assert.equal(scheduledState(Date.parse('2027-12-01T00:00:00+05:30')).unlockedDays, 31);

const resource = { title: 'Example source', publisher: 'Example publisher', format: 'Article', url: 'https://example.com/learn', focus: 'Read the example section.' };
const complete = structuredClone(days);
complete[0] = { ...complete[0], title: 'Example topic', summary: ['First short line.', 'Second short line.'], resources: [resource, { ...resource, format: 'Video' }] };
assert.equal(validateDays(complete)[0].title, 'Example topic');
const series = structuredClone(complete); series[0].resources.push({ ...resource, format: 'Video' });
assert.equal(validateDays(series)[0].resources.length, 3);
assert.throws(() => validateDays(days.slice(1)), /31 days/);
const duplicate = structuredClone(days); duplicate[1].day = 1;
assert.throws(() => validateDays(duplicate), /unique integers/);
const invalid = structuredClone(complete); invalid[0].resources[0].url = 'javascript:alert(1)';
assert.throws(() => validateDays(invalid), /HTTPS/);
const badSummary = structuredClone(complete); badSummary[0].summary.pop();
assert.throws(() => validateDays(badSummary), /two short summary/);
const badResource = structuredClone(complete); badResource[0].resources[0].publisher = '';
assert.throws(() => validateDays(badResource), /publisher/);
const badFormat = structuredClone(complete); badFormat[0].resources[0].format = 'Other';
assert.throws(() => validateDays(badFormat), /one article and one or two videos/);
const paper = structuredClone(complete); paper[0].resources[0].format = 'Paper';
assert.throws(() => validateDays(paper), /one article and one or two videos/);
const tooFew = structuredClone(complete); tooFew[0].resources.pop();
assert.throws(() => validateDays(tooFew), /one article and one or two videos/);
const tooMany = structuredClone(complete); tooMany[0].resources.push({ ...resource, format: 'Video' }, { ...resource, format: 'Video' });
assert.throws(() => validateDays(tooMany), /one article and one or two videos/);
const duplicateFormat = structuredClone(complete); duplicateFormat[0].resources[1].format = 'Article';
assert.throws(() => validateDays(duplicateFormat), /one article and one or two videos/);
const missingArticle = structuredClone(complete); missingArticle[0].resources[0].format = 'Video';
assert.throws(() => validateDays(missingArticle), /one article and one or two videos/);
const missingFocus = structuredClone(complete); delete missingFocus[0].resources[0].focus;
assert.throws(() => validateDays(missingFocus), /guidance/);
const missingPrerequisites = structuredClone(complete); delete missingPrerequisites[0].prerequisites;
assert.throws(() => validateDays(missingPrerequisites), /prerequisites list/);
const invalidPrerequisite = structuredClone(complete); invalidPrerequisite[0].prerequisites = [{ ...days[1].prerequisites[0], focus: '' }];
assert.throws(() => validateDays(invalidPrerequisite), /viewing guidance/);
const nonYoutubePrerequisite = structuredClone(complete); nonYoutubePrerequisite[0].prerequisites = [{ ...days[1].prerequisites[0], url: 'https://youtube.com.example.org/video' }];
assert.throws(() => validateDays(nonYoutubePrerequisite), /HTTPS YouTube URL/);
const insecurePrerequisite = structuredClone(complete); insecurePrerequisite[0].prerequisites = [{ ...days[1].prerequisites[0], url: 'http://youtube.com/watch?v=example' }];
assert.throws(() => validateDays(insecurePrerequisite), /HTTPS YouTube URL/);
const pendingWithContent = structuredClone(days); pendingWithContent[0] = { day: 1, title: null, summary: ['Unexpected'], resources: [] };
assert.throws(() => validateDays(pendingWithContent), /empty content/);
const tooLong = structuredClone(days); tooLong[0].minutes = 61;
assert.throws(() => validateDays(tooLong), /45–60 minutes/);
const badIntro = structuredClone(days); badIntro[0].intro = ['Too short.'];
assert.throws(() => validateDays(badIntro), /6–7 line introduction/);
const emptyIntro = structuredClone(days); emptyIntro[0].intro[0] = '';
assert.throws(() => validateDays(emptyIntro), /6–7 line introduction/);
const invalidCheck = structuredClone(days); invalidCheck[0].questions[0].answer = '';
assert.throws(() => validateDays(invalidCheck), /knowledge checks/);
const pending = Array.from({ length: 31 }, (_, index) => ({ day: index + 1, title: null, summary: [], resources: [] }));
assert.equal(validateDays(pending).length, 31);
const pendingWithPrerequisite = structuredClone(pending); pendingWithPrerequisite[0].prerequisites = days[1].prerequisites;
assert.throws(() => validateDays(pendingWithPrerequisite), /pending topics must leave it empty/);

console.log('Passed: all 31 topics, prerequisite links, 63 main resources, knowledge checks, review access, and scheduled date boundaries.');
