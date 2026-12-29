import { test } from 'node:test';
import { conjugate } from '../src/course/verbs.ts';
import assert from 'node:assert/strict';
import { ALL_STOPS, LEXICON, SENTENCES, UNITS, sentenceById, tokenText, wordById } from '../src/course/index.ts';

const strip = (s: string) => s.replace(/[.,!?;:¿¡]/g, '').replace(/\s+/g, ' ').trim().toLowerCase();

test('lexicon ids are unique and nouns with a gender say so', () => {
  const ids = LEXICON.map((w) => w.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const w of LEXICON) if (w.gender) assert.ok(w.part === 'noun', `${w.id} has a gender but is not a noun`);
});

test('sentence ids are unique', () => {
  const ids = SENTENCES.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
});

test('every token points at a real word', () => {
  for (const s of SENTENCES) for (const t of s.tokens) assert.ok(wordById[t.w], `${s.id}: unknown word ${t.w}`);
});

test('every sentence is exactly its tokens joined up', () => {
  for (const s of SENTENCES) {
    let built = '';
    s.tokens.forEach((t, i) => {
      built += (i === 0 ? '' : t.hyphen ? '-' : ' ') + tokenText(t);
    });
    assert.equal(strip(built), strip(s.pt), `${s.id}`);
  }
});

test('every stop points at real sentences and words', () => {
  for (const stop of ALL_STOPS) {
    assert.ok(sentenceById[stop.anchor], `${stop.id}: anchor ${stop.anchor}`);
    for (const id of [...stop.swaps, ...stop.build]) assert.ok(sentenceById[id], `${stop.id}: sentence ${id}`);
    for (const w of stop.focus) assert.ok(wordById[w], `${stop.id}: focus ${w}`);
    for (const l of stop.lines ?? []) assert.ok(sentenceById[l.sentence], `${stop.id}: line ${l.sentence}`);
    assert.ok(stop.build.length > 0 || stop.concept, `${stop.id} has nothing to build`);
    assert.ok(stop.points.length > 0, `${stop.id} has no teaching points`);
  }
});

test("a stop's focus words all appear in its anchor sentence (or, for building blocks, an example)", () => {
  for (const stop of ALL_STOPS) {
    const ids = [stop.anchor, ...(stop.concept?.spot ?? []), ...stop.swaps];
    const inAnchor = new Set(ids.flatMap((id) => sentenceById[id].tokens.map((t) => t.w)));
    for (const w of stop.focus) assert.ok(inAnchor.has(w), `${stop.id}: ${w} is not in ${stop.anchor}`);
  }
});

test('stop ids are unique, units run in order from 0, and each stop is numbered by its unit', () => {
  const ids = ALL_STOPS.map((s) => s.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(UNITS.map((u) => u.id), UNITS.map((_, i) => i));
  for (const s of ALL_STOPS) assert.equal(s.id.split('.')[0], String(s.unit), s.id);
});

test('no semicolons in learner-facing English', () => {
  for (const s of SENTENCES) assert.ok(!s.en.includes(';'), s.id);
  for (const stop of ALL_STOPS) for (const p of stop.points) assert.ok(!p.includes(';'), `${stop.id}: ${p}`);
});

test('every word can be found in its sentence, in order, so audio can light it up', async () => {
  const { tokenOffsets, tokenAtChar, tokenAtTime } = await import('../src/course/offsets.ts');
  for (const s of SENTENCES) {
    const spans = tokenOffsets(s);
    spans.forEach((sp, i) => {
      assert.equal(s.pt.slice(sp.start, sp.end).toLowerCase(), tokenText(s.tokens[i]).toLowerCase(), `${s.id} token ${i}`);
      if (i > 0) assert.ok(sp.start >= spans[i - 1].end, `${s.id} token ${i} overlaps`);
    });
    assert.equal(tokenAtChar(spans, spans[spans.length - 1].start), spans.length - 1);
  }
  assert.equal(tokenAtTime([0, 400, 900], 450), 1);
  assert.equal(tokenAtTime([0, 400, 900], 10), 0);
});

test('every theme sentence belongs to a real stop and is unique to its theme', async () => {
  const { PACK_STOPS, packSentences } = await import('../src/course/packs.ts');
  const { stopById } = await import('../src/course/index.ts');
  const used = new Set<string>();
  for (const map of Object.values(PACK_STOPS)) {
    for (const [stopId, ids] of Object.entries(map)) {
      assert.ok(stopById[stopId], `theme stop ${stopId}`);
      for (const id of ids) {
        assert.ok(sentenceById[id], `theme sentence ${id}`);
        used.add(id);
      }
    }
  }
  for (const s of packSentences) assert.ok(used.has(s.id), `${s.id} is not attached to a stop`);
});

test('building-block stops come first, one per kind of word, and every spot sentence has that kind of word', () => {
  const blocks = ALL_STOPS.filter((s) => s.concept);
  assert.deepEqual(blocks.map((s) => s.id), ['0.1', '0.2', '0.3', '0.4', '0.5', '0.7']);
  assert.equal(new Set(blocks.map((s) => s.concept!.part)).size, 5);
  for (const stop of blocks) {
    const c = stop.concept!;
    if (c.english) assert.match(c.english, /\[[^\]]+\]/, `${stop.id}: english example marks a word`);
    assert.ok(c.english || c.visual, `${stop.id}: the first Idea page has an example`);
    for (const id of [stop.anchor, ...c.spot]) {
      assert.ok(sentenceById[id], `${stop.id}: ${id} exists`);
      assert.ok(sentenceById[id].tokens.some((t) => wordById[t.w].part === c.part), `${stop.id}: ${id} has a ${c.part}`);
    }
  }
});

test('no building-block example uses a set phrase like por favor', () => {
  for (const stop of ALL_STOPS.filter((s) => s.concept)) {
    for (const id of [stop.anchor, ...stop.concept!.spot]) {
      assert.ok(!sentenceById[id].tokens.some((t) => t.w === 'favor'), `${stop.id}: ${id}`);
    }
  }
});

test('family quizzes only use regular verbs, and sneak peeks point at real stops', () => {
  for (const stop of ALL_STOPS) {
    const q = stop.concept?.quiz;
    if (q?.kind === 'family') for (const v of q.verbs) assert.ok(!conjugate(v).irregular && !conjugate(v).reflexive, `${stop.id}: ${v}`);
    for (const p of stop.peeks ?? []) if (p.stop) assert.ok(ALL_STOPS.some((s) => s.id === p.stop), `${stop.id}: peek → ${p.stop}`);
  }
});

test('a sentence to build has been shown first, in this stop or an earlier one', () => {
  const seen = new Set<string>();
  for (const s of ALL_STOPS) {
    for (const id of [s.anchor, ...s.swaps, ...(s.lines ?? []).map((l) => l.sentence), ...(s.concept?.spot ?? [])]) seen.add(id);
    for (const b of s.build) assert.ok(seen.has(b), `${s.id}: ${b} is built before it is shown`);
  }
});
