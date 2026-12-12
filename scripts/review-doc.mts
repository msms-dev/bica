// Prints the course as Markdown for the tutor's review: every unit, stop and sentence with English
// and a word-by-word gloss. Usage: node scripts/review-doc.mts [firstUnit] [lastUnit]
import { UNITS, sentenceById, tokenText } from '../src/course/index.ts';
import { PACK_STOPS } from '../src/course/packs.ts';

const [from, to] = [Number(process.argv[2] ?? 0), Number(process.argv[3] ?? 99)];
const out: string[] = [];
for (const u of UNITS.filter((x) => x.id >= from && x.id <= to && x.stops.length)) {
  out.push(`### Unit ${u.id} · ${u.title}`, '');
  for (const st of u.stops) {
    out.push(`**Stop ${st.id} · ${st.title}**`, '');
    for (const p of st.points) out.push(`- ${p}`);
    out.push('', '| Portuguese | English | Word by word |', '| --- | --- | --- |');
    const themed = Object.values(PACK_STOPS).flatMap((m) => m[st.id] ?? []);
    const ids = [...new Set([...(st.lines ?? []).map((l) => l.sentence), st.anchor, ...st.swaps, ...st.build, ...themed])];
    for (const id of ids) {
      const s = sentenceById[id];
      const gloss = s.tokens.map((t) => t.gloss.startsWith("(") ? `${tokenText(t)} ${t.gloss}` : `${tokenText(t)} (${t.gloss})`).join(' · ');
      out.push(`| ${s.pt}${s.formal ? ' *(polite)*' : ''} | ${s.en} | ${gloss} |`);
    }
    out.push('');
  }
}
console.log(out.join('\n'));
