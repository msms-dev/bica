import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allForms, conjQuestion, conjugate, englishFor, formClipId, reachedTenses, VERB_IDS, TENSES, type Tense } from '../src/course/verbs.ts';

const row = (id: string, tense: Tense) => conjugate(id).forms[tense].map((f) => f?.text ?? null);

test('regular -ar, -er and -ir verbs follow the European Portuguese endings', () => {
  assert.deepEqual(row('falar', 'present'), ['falo', 'falas', 'fala', 'falamos', 'falam']);
  assert.deepEqual(row('falar', 'past'), ['falei', 'falaste', 'falou', 'falámos', 'falaram']);
  assert.deepEqual(row('falar', 'usedTo'), ['falava', 'falavas', 'falava', 'falávamos', 'falavam']);
  assert.deepEqual(row('falar', 'would'), ['falaria', 'falarias', 'falaria', 'falaríamos', 'falariam']);
  assert.deepEqual(row('falar', 'goingTo'), ['vou falar', 'vais falar', 'vai falar', 'vamos falar', 'vão falar']);
  assert.deepEqual(row('comer', 'present'), ['como', 'comes', 'come', 'comemos', 'comem']);
  assert.deepEqual(row('comer', 'past'), ['comi', 'comeste', 'comeu', 'comemos', 'comeram']);
  assert.deepEqual(row('comer', 'usedTo'), ['comia', 'comias', 'comia', 'comíamos', 'comiam']);
  assert.deepEqual(row('aprender', 'would'), ['aprenderia', 'aprenderias', 'aprenderia', 'aprenderíamos', 'aprenderiam']);
});

test('the big irregulars', () => {
  assert.deepEqual(row('ser', 'present'), ['sou', 'és', 'é', 'somos', 'são']);
  assert.deepEqual(row('ser', 'past'), ['fui', 'foste', 'foi', 'fomos', 'foram']);
  assert.deepEqual(row('ser', 'usedTo'), ['era', 'eras', 'era', 'éramos', 'eram']);
  assert.deepEqual(row('ser', 'would'), ['seria', 'serias', 'seria', 'seríamos', 'seriam']);
  assert.deepEqual(row('estar', 'present'), ['estou', 'estás', 'está', 'estamos', 'estão']);
  assert.deepEqual(row('estar', 'usedTo'), ['estava', 'estavas', 'estava', 'estávamos', 'estavam']);
  assert.deepEqual(row('ter', 'present'), ['tenho', 'tens', 'tem', 'temos', 'têm']);
  assert.deepEqual(row('ter', 'would'), ['teria', 'terias', 'teria', 'teríamos', 'teriam']);
  assert.deepEqual(row('ir', 'present'), ['vou', 'vais', 'vai', 'vamos', 'vão']);
  assert.deepEqual(row('ir', 'usedTo'), ['ia', 'ias', 'ia', 'íamos', 'iam']);
  assert.deepEqual(row('ir', 'goingTo'), ['vou', 'vais', 'vai', 'vamos', 'vão']);
  assert.deepEqual(row('fazer', 'present'), ['faço', 'fazes', 'faz', 'fazemos', 'fazem']);
  assert.deepEqual(row('fazer', 'would'), ['faria', 'farias', 'faria', 'faríamos', 'fariam']);
  assert.deepEqual(row('querer', 'present'), ['quero', 'queres', 'quer', 'queremos', 'querem']);
  assert.deepEqual(row('querer', 'usedTo'), ['queria', 'querias', 'queria', 'queríamos', 'queriam']);
  assert.deepEqual(row('poder', 'present'), ['posso', 'podes', 'pode', 'podemos', 'podem']);
  assert.deepEqual(row('vir', 'present'), ['venho', 'vens', 'vem', 'vimos', 'vêm']);
  assert.deepEqual(row('ver', 'present'), ['vejo', 'vês', 'vê', 'vemos', 'veem']);
  assert.deepEqual(row('ver', 'usedTo'), ['via', 'vias', 'via', 'víamos', 'viam']);
  assert.deepEqual(row('dar', 'present'), ['dou', 'dás', 'dá', 'damos', 'dão']);
  assert.deepEqual(row('dar', 'usedTo'), ['dava', 'davas', 'dava', 'dávamos', 'davam']);
  assert.deepEqual(row('sair', 'present'), ['saio', 'sais', 'sai', 'saímos', 'saem']);
});

test('spelling changes keep the sound', () => {
  assert.equal(row('chegar', 'past')[0], 'cheguei');
  assert.equal(row('chegar', 'past')[1], 'chegaste');
  assert.equal(row('ligar', 'past')[0], 'liguei');
  assert.deepEqual(row('conhecer', 'present'), ['conheço', 'conheces', 'conhece', 'conhecemos', 'conhecem']);
});

test('verbs with -se carry their little word', () => {
  assert.deepEqual(row('chamar-se', 'present'), ['chamo-me', 'chamas-te', 'chama-se', 'chamamo-nos', 'chamam-se']);
  assert.deepEqual(row('levantar-se', 'past'), ['levantei-me', 'levantaste-te', 'levantou-se', 'levantámo-nos', 'levantaram-se']);
  assert.deepEqual(row('lembrar-se', 'usedTo'), ['lembrava-me', 'lembravas-te', 'lembrava-se', 'lembrávamo-nos', 'lembravam-se']);
  assert.deepEqual(row('chamar-se', 'would'), ['chamar-me-ia', 'chamar-te-ias', 'chamar-se-ia', 'chamar-nos-íamos', 'chamar-se-iam']);
  assert.deepEqual(row('levantar-se', 'goingTo'), ['vou levantar-me', 'vais levantar-te', 'vai levantar-se', 'vamos levantar-nos', 'vão levantar-se']);
});

test('chover only has the "it" form', () => {
  assert.deepEqual(row('chover', 'present'), [null, null, 'chove', null, null]);
  assert.deepEqual(row('chover', 'past'), [null, null, 'choveu', null, null]);
});

test('every verb conjugates, and each form spells out from its parts', () => {
  assert.ok(VERB_IDS.length >= 30);
  for (const id of VERB_IDS) {
    const v = conjugate(id);
    for (const t of TENSES) {
      for (const f of v.forms[t.id]) {
        if (!f) continue;
        assert.equal(f.stem + f.ending + f.tail, f.text, `${id} ${t.id} ${f.text}`);
        assert.ok(!/undefined/.test(f.text), `${id} ${t.id}`);
      }
    }
  }
});

test('conjugation questions have one right answer among different choices', () => {
  for (const id of VERB_IDS) {
    for (let seed = 0; seed < 12; seed++) {
      const q = conjQuestion(id, ['present', 'past', 'usedTo'], seed);
      assert.ok(q, id);
      assert.equal(new Set(q!.options).size, q!.options.length, `${id}: options unique`);
      assert.ok(q!.options.includes(q!.answer));
      assert.ok(q!.options.length >= 2);
      assert.equal(conjugate(id).forms[q!.tense][q!.person]!.text, q!.answer);
    }
  }
  assert.deepEqual(reachedTenses({}), ['present']);
  assert.deepEqual(reachedTenses({ '9.1': 1, '8.1': 1 }), ['present', 'goingTo', 'past']);
});

test('each verb form has its own clip id, and accents keep look-alikes apart', () => {
  assert.equal(formClipId('falámos'), 'v-fala1mos');
  assert.notEqual(formClipId('falámos'), formClipId('falamos'));
  assert.equal(formClipId('vou comer'), 'v-vou_comer');
  assert.equal(formClipId('chamar-me-ia'), 'v-chamar-me-ia');
  assert.notEqual(formClipId('têm'), formClipId('tem'));
  assert.notEqual(formClipId('pôde'), formClipId('pode'));
  const forms = allForms();
  const byId = new Map<string, string>();
  for (const f of forms) {
    assert.match(f.id, /^v-[a-z0-9_-]+$/);
    assert.ok(!byId.has(f.id) || byId.get(f.id) === f.text, `${f.id} clash`);
    byId.set(f.id, f.text);
  }
  const texts = new Set(forms.map((f) => f.text));
  assert.equal(texts.size, forms.length, 'no two ids for one spelling');
});

test('every form has an English meaning', () => {
  assert.equal(englishFor('comer', 'present', 2), 'he / she eats');
  assert.equal(englishFor('ser', 'present', 0), 'I am');
  assert.equal(englishFor('ir', 'past', 1), 'you went');
  assert.equal(englishFor('falar', 'usedTo', 3), 'we used to speak');
  assert.equal(englishFor('comer', 'goingTo', 4), 'they are going to eat');
  assert.equal(englishFor('chover', 'present', 2), 'it rains');
  for (const id of VERB_IDS) for (const t of TENSES) for (let p = 0; p < 5; p++) if (conjugate(id).forms[t.id][p]) assert.ok(englishFor(id, t.id, p).length > 2, `${id} ${t.id} ${p}`);
});
