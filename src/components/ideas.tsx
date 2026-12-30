// Pieces for the Idea pages of building-block stops: English examples with marked words, the
// drawn examples (o/a, the ending tells who, the verb families, the rule-breakers), the
// "which family?" quiz, sneak-peek notes and the guarda-freio's "here's what's next" lines.
import { useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { speak } from '../audio/speak.ts';
import { conjugate, formClipId, type Form } from '../course/verbs.ts';
import { sentenceById, wordById } from '../course/index.ts';
import type { IdeaPage, Part, Visual } from '../course/types.ts';
import { colors, fonts, partColor, radius } from '../theme/tokens.ts';
import { Muted } from './ui.tsx';
import { Choice, noFullStop, PlayButtons, useFlagClip } from './bica.tsx';
import { FormText, ENDING, IRREG } from './verbs.tsx';
import { SpeakerIcon } from './icons.tsx';

/**
 * An English line with some words marked, like "I [eat] bread". Each marked word is its own tag,
 * so a highlight never spills onto a space or a line break.
 */
export function EnglishLine({ text, part, size = 19 }: { text: string; part: Part; size?: number }) {
  const c = partColor[part];
  const words = text.split(/\s+/).filter(Boolean);
  let inMark = false;
  const pieces: { word: string; mark: boolean }[] = [];
  for (const w of words) {
    const opens = w.startsWith('[');
    const closes = w.includes(']');
    const mark: boolean = inMark || opens;
    pieces.push({ word: w.replace(/[[\]]/g, ''), mark });
    inMark = mark && !closes;
  }
  return (
    <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', columnGap: 6, rowGap: 6 }}>
      {pieces.map((p, n) => {
        if (!p.mark) {
          return (
            <Text key={n} style={{ fontFamily: fonts.serif, fontSize: size, color: colors.ink }}>
              {p.word}
            </Text>
          );
        }
        // Keep trailing punctuation outside the tag: "[coffee]." → coffee + "."
        const m = p.word.match(/^(.*?)([.,!?;:]*)$/)!;
        return (
          <View key={n} style={{ flexDirection: 'row', alignItems: 'center' }}>
            <View style={{ backgroundColor: c.fill, borderRadius: 6, paddingHorizontal: 6, paddingVertical: 1 }}>
              <Text style={{ fontFamily: fonts.serif, fontSize: size, color: c.ink }}>{m[1]}</Text>
            </View>
            {m[2] ? <Text style={{ fontFamily: fonts.serif, fontSize: size, color: colors.ink }}>{m[2]}</Text> : null}
          </View>
        );
      })}
    </View>
  );
}

const PEOPLE = [
  { pt: 'eu', en: 'I eat' },
  { pt: 'tu', en: 'you eat' },
  { pt: 'ele / ela', en: 'he / she eats' },
  { pt: 'nós', en: 'we eat' },
  { pt: 'eles / elas', en: 'they eat' },
];

/** comer for each person: the pronoun in grey (you can leave it out), the ending in orange. */
function WhoEnding() {
  const flag = useFlagClip();
  const forms = conjugate('comer').forms.present;
  const [on, setOn] = useState<number | null>(null);
  return (
    <View style={box}>
      <Muted>comer · to eat</Muted>
      {forms.map((f, p) =>
        f ? (
          <Pressable
            key={p}
            accessibilityRole="button"
            accessibilityLabel={`${PEOPLE[p].pt} ${f.text}, ${PEOPLE[p].en}`}
            onPress={() => {
              setOn(p);
              void speak(f.text, formClipId(f.text));
            }}
            onLongPress={() => flag(formClipId(f.text), f.text)}
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              gap: 10,
              minHeight: 46,
              paddingHorizontal: 10,
              borderRadius: radius.sm,
              backgroundColor: on === p ? partColor.verb.fill : 'transparent',
            }}
          >
            <Text style={{ width: 84, fontFamily: fonts.serif, fontSize: 16, color: colors.muted }}>({PEOPLE[p].pt})</Text>
            <View style={{ width: 118 }}>
              <FormText form={f} size={21} />
            </View>
            <Text style={{ flex: 1, fontFamily: fonts.sans, fontSize: 14, color: colors.inkSoft }}>{PEOPLE[p].en}</Text>
            <SpeakerIcon color={colors.border} size={16} />
          </Pressable>
        ) : null,
      )}
      <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.muted }}>The words in brackets are optional. The orange ending does the job.</Text>
    </View>
  );
}

const split = (stem: string, ending: string): Form => ({ text: stem + ending, stem, ending, tail: '', irregular: false });
const FAMILIES = [
  { fam: '-ar', inf: split('fal', 'ar'), en: 'to speak', clip: 'falar', stem: 'fal', ends: ['o', 'as', 'a', 'amos', 'am'] },
  { fam: '-er', inf: split('com', 'er'), en: 'to eat', clip: 'comer', stem: 'com', ends: ['o', 'es', 'e', 'emos', 'em'] },
  { fam: '-ir', inf: split('part', 'ir'), en: 'to leave', clip: undefined, stem: 'part', ends: ['o', 'es', 'e', 'imos', 'em'] },
];

function Families() {
  const flag = useFlagClip();
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {FAMILIES.map((f) => (
        <Pressable
          key={f.fam}
          accessibilityRole="button"
          accessibilityLabel={`${f.inf.text}, ${f.en}`}
          onPress={() => void speak(f.inf.text, f.clip)}
          onLongPress={() => flag(f.clip, f.inf.text)}
          style={{ flex: 1, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 10, alignItems: 'center', gap: 4 }}
        >
          <Text style={{ fontFamily: fonts.sansSemi, fontSize: 18, color: ENDING }}>{f.fam}</Text>
          <FormText form={f.inf} size={20} />
          <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>{f.en}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function FamilyEndings() {
  const who = ['eu (I)', 'tu (you)', 'ele (he)', 'nós (we)', 'eles (they)'];
  return (
    <View style={box}>
      <View style={{ flexDirection: 'row' }}>
        <View style={{ width: 82, gap: 8, paddingTop: 26 }}>
          {who.map((w) => (
            <Text key={w} style={{ fontFamily: fonts.sansMedium, fontSize: 12, color: colors.muted, height: 22, lineHeight: 22 }}>
              {w}
            </Text>
          ))}
        </View>
        {FAMILIES.map((f) => (
          <View key={f.fam} style={{ flex: 1, gap: 8 }}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: colors.ink, height: 18 }}>{f.inf.text}</Text>
            {f.ends.map((e, n) => (
              <View key={n} style={{ height: 22, justifyContent: 'center' }}>
                <FormText form={split(f.stem, e)} size={16} />
              </View>
            ))}
          </View>
        ))}
      </View>
    </View>
  );
}

const RULE_BREAKERS = [
  { inf: 'ser', en: 'to be', real: 'sou', pattern: 'so' },
  { inf: 'ter', en: 'to have', real: 'tenho', pattern: 'teo' },
  { inf: 'ir', en: 'to go', real: 'vou', pattern: 'io' },
  { inf: 'fazer', en: 'to do', real: 'faço', pattern: 'fazo' },
];

function IrregularPeek() {
  const flag = useFlagClip();
  return (
    <View style={box}>
      <View style={{ flexDirection: 'row' }}>
        <Muted style={{ flex: 1.3 }}>verb</Muted>
        <Muted style={{ flex: 1 }}>"I" really is</Muted>
        <Muted style={{ flex: 1 }}>the pattern says</Muted>
      </View>
      {RULE_BREAKERS.map((r) => (
        <Pressable
          key={r.inf}
          accessibilityRole="button"
          accessibilityLabel={`${r.inf}, ${r.en}: eu ${r.real}`}
          onPress={() => void speak(r.real, formClipId(r.real))}
          onLongPress={() => flag(formClipId(r.real), r.real)}
          style={{ flexDirection: 'row', alignItems: 'center', minHeight: 40, borderTopWidth: 1, borderTopColor: colors.surfaceInset }}
        >
          <View style={{ flex: 1.3 }}>
            <Text style={{ fontFamily: fonts.serif, fontSize: 17, color: colors.ink }}>{r.inf}</Text>
            <Text style={{ fontFamily: fonts.sans, fontSize: 11, color: colors.muted }}>{r.en}</Text>
          </View>
          <Text style={{ flex: 1, fontFamily: fonts.serif, fontSize: 19, color: IRREG }}>eu {r.real}</Text>
          <Text style={{ flex: 1, fontFamily: fonts.serif, fontSize: 17, color: colors.muted, textDecorationLine: 'line-through' }}>{r.pattern}</Text>
        </Pressable>
      ))}
    </View>
  );
}

function Article() {
  const flag = useFlagClip();
  const cell = (little: string, noun: string, en: string, part: 'm' | 'f', clip?: string) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${little} ${noun}, ${en}`}
      onPress={() => void speak(`${little} ${noun}`, clip)}
      onLongPress={() => flag(clip, `${little} ${noun}`)}
      style={{ flex: 1, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 10, gap: 2 }}
    >
      <Text style={{ fontFamily: fonts.serif, fontSize: 20 }}>
        <Text style={{ color: partColor.little.ink, backgroundColor: partColor.little.fill }}>{little}</Text>
        <Text style={{ color: colors.ink }}> </Text>
        <Text style={{ color: partColor.noun.ink }}>{noun}</Text>
      </Text>
      <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>
        {en} · {part === 'm' ? 'masculine' : 'feminine'}
      </Text>
    </Pressable>
  );
  return (
    <View style={{ gap: 8 }}>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {cell('o', 'café', 'the coffee', 'm', 'cafe')}
        {cell('a', 'água', 'the water', 'f', 'agua')}
      </View>
      <View style={{ flexDirection: 'row', gap: 8 }}>
        {cell('um', 'café', 'a coffee', 'm')}
        {cell('uma', 'água', 'a water', 'f')}
      </View>
    </View>
  );
}

/** frio, fria, frios, frias: the ending follows the noun. */
function Agreement() {
  const rows = [
    { little: 'o', noun: 'café', adj: 'fri', end: 'o', en: 'the cold coffee', who: 'masculine' },
    { little: 'a', noun: 'água', adj: 'fri', end: 'a', en: 'the cold water', who: 'feminine' },
    { little: 'os', noun: 'cafés', adj: 'fri', end: 'os', en: 'the cold coffees', who: 'masculine, more than one' },
    { little: 'as', noun: 'águas', adj: 'fri', end: 'as', en: 'the cold waters', who: 'feminine, more than one' },
  ];
  return (
    <View style={box}>
      {rows.map((r) => (
        <Pressable
          key={r.end}
          accessibilityRole="button"
          accessibilityLabel={`${r.little} ${r.noun} ${r.adj}${r.end}, ${r.en}`}
          onPress={() => void speak(`${r.little} ${r.noun} ${r.adj}${r.end}`)}
          style={{ flexDirection: 'row', alignItems: 'center', minHeight: 46, borderTopWidth: 1, borderTopColor: colors.surfaceInset, gap: 8 }}
        >
          <Text style={{ flex: 1, fontFamily: fonts.serif, fontSize: 20 }}>
            <Text style={{ color: partColor.little.ink }}>{r.little} </Text>
            <Text style={{ color: partColor.noun.ink }}>{r.noun} </Text>
            <Text style={{ color: partColor.adjective.ink }}>{r.adj}</Text>
            <Text style={{ color: partColor.adjective.ink, backgroundColor: partColor.adjective.fill, fontFamily: fonts.sansSemi }}>{r.end}</Text>
          </Text>
          <Text style={{ width: 128, fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>{r.who}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const PRONOUN_EXAMPLES = [
  { pt: 'eu', en: 'I', sentence: 's0-i-like-coffee' },
  { pt: 'tu', en: 'you (a friend)', sentence: 's0-tu-gostas' },
  { pt: 'ele', en: 'he', sentence: 's0-ele-come' },
  { pt: 'ela', en: 'she', sentence: 's0-ela-carne' },
  { pt: 'nós', en: 'we', sentence: 's0-nos-pao' },
  { pt: 'eles', en: 'they (men or mixed)', sentence: 's0-eles-fruta' },
  { pt: 'elas', en: 'they (all women)', sentence: 's0-elas-agua' },
];

function PronounList() {
  const flag = useFlagClip();
  return (
    <View style={box}>
      {PRONOUN_EXAMPLES.map((p) => {
        const s = sentenceById[p.sentence];
        return (
          <Pressable
            key={p.pt}
            accessibilityRole="button"
            accessibilityLabel={`${p.pt}, ${p.en}: ${s.pt}`}
            onPress={() => void speak(s.pt, s.id)}
            onLongPress={() => flag(s.id, s.pt)}
            style={{ flexDirection: 'row', alignItems: 'center', minHeight: 50, borderTopWidth: 1, borderTopColor: colors.surfaceInset, gap: 10 }}
          >
            <View style={{ width: 92 }}>
              <Text style={{ fontFamily: fonts.serif, fontSize: 19, color: partColor.pronoun.ink }}>{p.pt}</Text>
              <Text style={{ fontFamily: fonts.sans, fontSize: 11, color: colors.muted }}>{p.en}</Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={{ fontFamily: fonts.serif, fontSize: 16, color: colors.ink }}>{noFullStop(s.pt)}</Text>
              <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>{s.en}</Text>
            </View>
            <SpeakerIcon color={colors.border} size={16} />
          </Pressable>
        );
      })}
    </View>
  );
}

const LITTLE_KINDS = [
  { name: 'articles', what: 'the, a', words: 'o, a, os, as, um, uma' },
  { name: 'prepositions', what: 'of, in, with, for', words: 'de, em, com, para, por' },
  { name: 'conjunctions', what: 'and, but, if', words: 'e, mas, se, que' },
  { name: 'adverbs', what: 'not, very, today', words: 'não, muito, hoje, já' },
];

function LittleKinds() {
  return (
    <View style={box}>
      {LITTLE_KINDS.map((k) => (
        <View key={k.name} style={{ flexDirection: 'row', minHeight: 44, alignItems: 'center', borderTopWidth: 1, borderTopColor: colors.surfaceInset, gap: 10 }}>
          <View style={{ width: 112 }}>
            <Text style={{ fontFamily: fonts.sansSemi, fontSize: 14, color: partColor.little.ink }}>{k.name}</Text>
            <Text style={{ fontFamily: fonts.sans, fontSize: 11, color: colors.muted }}>{k.what}</Text>
          </View>
          <Text style={{ flex: 1, fontFamily: fonts.serif, fontSize: 17, color: colors.ink }}>{k.words}</Text>
        </View>
      ))}
    </View>
  );
}

/** A row you tap to hear: Portuguese on the left, English beside it. */
function HearRow({ pt, en, clip, note }: { pt: string; en: string; clip?: string; note?: string }) {
  const flag = useFlagClip();
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${pt}, ${en}`}
      onPress={() => void speak(pt, clip)}
      onLongPress={() => flag(clip, pt)}
      style={{ flexDirection: 'row', alignItems: 'center', minHeight: 46, borderTopWidth: 1, borderTopColor: colors.surfaceInset, gap: 10 }}
    >
      <View style={{ flex: 1 }}>
        <Text style={{ fontFamily: fonts.serif, fontSize: 18, color: colors.ink }}>{noFullStop(pt)}</Text>
        <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>{en}</Text>
      </View>
      {note ? <Text style={{ maxWidth: 140, fontFamily: fonts.sans, fontSize: 12, color: colors.inkSoft, textAlign: 'right' }}>{note}</Text> : null}
      <SpeakerIcon color={colors.border} size={16} />
    </Pressable>
  );
}

const QUESTION_WORDS = [
  { pt: 'Quem é?', en: 'Who is it?', word: 'quem · who', clip: 's7-quem' },
  { pt: 'O que é isto?', en: 'What is this?', word: 'o que · what', clip: 's7-o-que' },
  { pt: 'Onde é o café?', en: 'Where is the café?', word: 'onde · where', clip: 's1-onde' },
  { pt: 'Quando é o jantar?', en: 'When is dinner?', word: 'quando · when', clip: 's7-quando' },
  { pt: 'Porquê?', en: 'Why?', word: 'porquê · why', clip: 's1-porque' },
  { pt: 'Como te chamas?', en: 'What is your name? (literally: how do you call yourself?)', word: 'como · how', clip: 's1-como' },
  { pt: 'Quanto custa?', en: 'How much is it?', word: 'quanto · how much', clip: 's7-quanto' },
];

const SOUNDS = [
  { pt: 'não · pão', en: 'ão: a nasal "ow", said through the nose', clip: 'nao' },
  { pt: 'vinho', en: 'nh: like the "ny" in canyon', clip: 'vinho' },
  { pt: 'trabalho', en: 'lh: like the "lli" in million', clip: 'trabalho' },
  { pt: 'licença', en: 'ç: always an s sound', clip: 'licenca' },
  { pt: 'dois · três', en: 's at the end of a syllable: a soft "sh"', clip: 'dois' },
  { pt: 'obrigado', en: 'o at the end: "oo". Unstressed vowels almost vanish: o-bri-GA-du', clip: 'obrigado' },
  { pt: 'noite · tarde', en: 'e at the end: barely said at all, "NOYT", "TARD"', clip: 'noite' },
  { pt: 'restaurante', en: 'r at the start (or rr): a throaty sound, like a French r', clip: 'restaurante' },
  { pt: 'para', en: 'r between vowels: a quick tap, like the tt in American "butter"', clip: 'para' },
  { pt: 'queijo · sei', en: 'ei: like "ay" in say (in Lisbon often closer to "ai")', clip: undefined },
];

function SerEstar() {
  const flag = useFlagClip();
  const card = (title: string, pt: string, en: string, why: string, clip?: string) => (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={`${pt}, ${en}`}
      onPress={() => void speak(pt, clip)}
      onLongPress={() => flag(clip, pt)}
      style={{ flex: 1, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 12, gap: 4 }}
    >
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 12, color: partColor.verb.ink }}>{title}</Text>
      <Text style={{ fontFamily: fonts.serif, fontSize: 20, color: colors.ink }}>{noFullStop(pt)}</Text>
      <Text style={{ fontFamily: fonts.sans, fontSize: 13, color: colors.inkSoft }}>{en}</Text>
      <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>{why}</Text>
    </Pressable>
  );
  return (
    <View style={{ flexDirection: 'row', gap: 8 }}>
      {card('ser', 'Sou bom.', 'I am good (a good person).', 'What you are: it lasts.')}
      {card('estar', 'Estou bem.', 'I am good (I feel fine).', 'How you are right now.')}
    </View>
  );
}

function SerForms() {
  const flag = useFlagClip();
  const v = conjugate('ser');
  const who = ['eu (I)', 'tu (you)', 'ele / ela (he / she / it)', 'nós (we)', 'eles / elas (they)'];
  return (
    <View style={box}>
      {v.forms.present.map((f, p) =>
        f ? (
          <Pressable
            key={p}
            accessibilityRole="button"
            onPress={() => void speak(f.text, formClipId(f.text))}
            onLongPress={() => flag(formClipId(f.text), f.text)}
            style={{ flexDirection: 'row', alignItems: 'center', minHeight: 42, borderTopWidth: p ? 1 : 0, borderTopColor: colors.surfaceInset }}
          >
            <Text style={{ width: 170, fontFamily: fonts.sansMedium, fontSize: 13, color: colors.muted }}>{who[p]}</Text>
            <FormText form={f} size={20} />
          </Pressable>
        ) : null,
      )}
    </View>
  );
}

function MeTe() {
  const rows = [
    ['eu', 'I', 'me', 'me, myself', 'Chamo-me Ana.'],
    ['tu', 'you', 'te', 'you, yourself', 'Como te chamas?'],
    ['ele / ela / você', 'he, she, you (polite)', 'se', 'himself, herself, yourself', 'Como se chama?'],
    ['nós', 'we', 'nos', 'us, ourselves', 'Chamamo-nos Silva.'],
  ];
  return (
    <View style={box}>
      <View style={{ flexDirection: 'row' }}>
        <Muted style={{ flex: 1 }}>who does it</Muted>
        <Muted style={{ flex: 1 }}>to themselves</Muted>
      </View>
      {rows.map((r) => (
        <Pressable
          key={r[0]}
          accessibilityRole="button"
          onPress={() => void speak(r[4])}
          style={{ flexDirection: 'row', alignItems: 'center', minHeight: 54, borderTopWidth: 1, borderTopColor: colors.surfaceInset }}
        >
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: fonts.serif, fontSize: 17, color: partColor.pronoun.ink }}>{r[0]}</Text>
            <Text style={{ fontFamily: fonts.sans, fontSize: 11, color: colors.muted }}>{r[1]}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={{ fontFamily: fonts.serif, fontSize: 17, color: partColor.pronoun.ink }}>{r[2]}</Text>
            <Text style={{ fontFamily: fonts.sans, fontSize: 11, color: colors.muted }}>{r[1 + 2]}</Text>
            <Text style={{ fontFamily: fonts.serif, fontSize: 13, color: colors.inkSoft }}>{r[4]}</Text>
          </View>
        </Pressable>
      ))}
    </View>
  );
}

function Plural() {
  const rows = [
    { one: 'o café é bom', many: 'os cafés são bons', en: 'the coffee is good → the coffees are good' },
    { one: 'a casa é grande', many: 'as casas são grandes', en: 'the house is big → the houses are big' },
    { one: 'o pão é bom', many: 'os pães são bons', en: 'ão words change more: pão → pães' },
  ];
  return (
    <View style={box}>
      {rows.map((r) => (
        <Pressable
          key={r.one}
          accessibilityRole="button"
          onPress={() => void speak(r.many)}
          style={{ minHeight: 56, borderTopWidth: 1, borderTopColor: colors.surfaceInset, paddingVertical: 6, gap: 2 }}
        >
          <Text style={{ fontFamily: fonts.serif, fontSize: 17, color: colors.ink }}>
            {r.one} <Text style={{ color: colors.muted }}>→</Text> {r.many}
          </Text>
          <Text style={{ fontFamily: fonts.sans, fontSize: 12, color: colors.muted }}>{r.en}</Text>
        </Pressable>
      ))}
    </View>
  );
}

export function IdeaVisual({ visual }: { visual: Visual }) {
  switch (visual) {
    case 'questionWords':
      return (
        <View style={box}>
          {QUESTION_WORDS.map((q) => (
            <HearRow key={q.word} pt={q.pt} en={q.en} clip={q.clip} note={q.word} />
          ))}
        </View>
      );
    case 'sounds':
      return (
        <View style={box}>
          {SOUNDS.map((q, n) => (
            <HearRow key={n} pt={q.pt.split(' · ')[0]} en={q.en} clip={q.clip} note={q.pt.includes(' · ') ? q.pt : undefined} />
          ))}
        </View>
      );
    case 'serEstar':
      return <SerEstar />;
    case 'serForms':
      return <SerForms />;
    case 'meTe':
      return <MeTe />;
    case 'plural':
      return <Plural />;
    case 'bomBem':
      return (
        <View style={box}>
          <HearRow pt="O café é bom." en="The coffee is good. (a thing: bom)" note="bom · good" />
          <HearRow pt="Boa tarde." en="Good afternoon. (tarde is feminine: boa)" clip="s1-boa-tarde" note="boa · good" />
          <HearRow pt="Estou bem." en="I'm fine. (how I am: bem)" clip="s3-estou-bem" note="bem · well" />
          <HearRow pt="Falas bem português." en="You speak Portuguese well. (how: bem)" note="bem · well" />
        </View>
      );
    case 'agreement':
      return <Agreement />;
    case 'pronounList':
      return <PronounList />;
    case 'littleKinds':
      return <LittleKinds />;
    case 'article':
      return <Article />;
    case 'whoEnding':
      return <WhoEnding />;
    case 'families':
      return <Families />;
    case 'familyEndings':
      return <FamilyEndings />;
    case 'irregularPeek':
      return <IrregularPeek />;
  }
}

/** One extra Idea page. */
export function IdeaPageView({ stopId, page, n, of }: { stopId: string; page: IdeaPage; n: number; of: number }) {
  return (
    <>
      <View style={{ gap: 4 }}>
        {of > 1 ? (
          <Text accessibilityLabel={`Stop ${stopId}, idea ${n} of ${of}`} style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.accent }}>
            Idea {n} of {of}
          </Text>
        ) : null}
        <Text style={{ fontFamily: fonts.bold, fontSize: 28, lineHeight: 34, color: colors.ink }}>{page.title}</Text>
      </View>
      {page.text.map((t, k) => (
        <Text key={k} style={{ fontFamily: fonts.sans, fontSize: 17, lineHeight: 25, color: colors.ink }}>
          {t}
        </Text>
      ))}
      {page.visual ? <IdeaVisual visual={page.visual} /> : null}
      {page.after?.length ? (
        <View style={{ backgroundColor: colors.accentTint, borderRadius: radius.md, padding: 14, gap: 8 }}>
          {page.after.map((t, k) => (
            <Text key={k} style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: colors.ink }}>
              {t}
            </Text>
          ))}
        </View>
      ) : null}
    </>
  );
}

/** "Which family is falar in?" */
export function FamilyQuiz({ verbId, onDone }: { verbId: string; onDone: (ok: boolean) => void }) {
  const v = conjugate(verbId);
  const eu = v.forms.present[0]!;
  return (
    <Choice
      sub="Which family?"
      prompt=""
      header={
        <View style={{ gap: 4 }}>
          <Text style={{ fontFamily: fonts.serif, fontSize: 32, color: colors.ink }}>{v.infinitive}</Text>
          <Muted>{wordById[verbId].en}</Muted>
        </View>
      }
      options={['-ar', '-er', '-ir']}
      answer={`-${v.group}`}
      reveal={
        <View style={{ gap: 6 }}>
          <Text style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.ink }}>
            {v.infinitive} ends in -{v.group}, so "I" is <Text style={{ fontFamily: fonts.sansSemi }}>{eu.text}</Text>.
          </Text>
          <PlayButtons text={eu.text} clipId={formClipId(eu.text)} compact />
        </View>
      }
      onDone={onDone}
    />
  );
}

/** Notes for things a stop shows before they are taught. */
export function Peeks({ peeks }: { peeks: { text: string; stop?: string }[] }) {
  return (
    <View style={{ backgroundColor: colors.tramTint, borderRadius: radius.lg, padding: 14, gap: 8 }}>
      <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.tramInk }}>Sneak peek</Text>
      {peeks.map((p, k) => (
        <Text key={k} style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: colors.ink }}>
          {p.text}
          {p.stop ? <Text style={{ color: colors.muted }}> (stop {p.stop})</Text> : null}
        </Text>
      ))}
    </View>
  );
}

/** The guarda-freio says what's coming, the first time each kind of step appears. */
/** One plain line saying what this kind of step asks, the first time it comes up. */
export function StepIntro({ text }: { text: string }) {
  return <Text style={{ fontFamily: fonts.sansMedium, fontSize: 15, lineHeight: 21, color: colors.inkSoft }}>{text}</Text>;
}

const box = { backgroundColor: colors.surface, borderWidth: 2, borderColor: colors.border, borderRadius: radius.lg, padding: 12, gap: 6 } as const;

/** The clips an Idea page's example can play, so they can be fetched ahead. */
export function visualClips(visual?: Visual): string[] {
  switch (visual) {
    case 'whoEnding':
      return conjugate('comer').forms.present.flatMap((f) => (f ? [formClipId(f.text)] : []));
    case 'families':
      return ['falar', 'comer'];
    case 'irregularPeek':
      return RULE_BREAKERS.map((r) => formClipId(r.real));
    case 'article':
      return ['cafe', 'agua'];
    case 'pronounList':
      return PRONOUN_EXAMPLES.map((p) => p.sentence);
    case 'questionWords':
      return QUESTION_WORDS.map((q) => q.clip);
    case 'sounds':
      return SOUNDS.flatMap((q) => (q.clip ? [q.clip] : []));
    case 'bomBem':
      return ['s1-boa-tarde', 's3-estou-bem'];
    case 'serForms':
      return conjugate('ser').forms.present.flatMap((f) => (f ? [formClipId(f.text)] : []));
    default:
      return [];
  }
}
