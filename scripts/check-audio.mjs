// Checks every recorded clip and makes a report you can listen through. Run on the Mac, in the bica folder:
//
//   node scripts/check-audio.mjs                    (then: open audio/report.html)
//   node scripts/check-audio.mjs --flags=ids        (adds the clips you flagged in the app: Me → Sounds to fix → Send the list)
//   node scripts/check-audio.mjs --ok=ids           (marks clips you listened to and are happy with, so they stop showing)
//
// What it looks for, in each clip:
//   Problems: silent or nearly silent · cut off mid-sound · the recording stops too soon · trimming cut the ending · distorted ·
//             speech-to-text heard something different (after transcribe-audio.mjs) · you flagged it
//   Worth a listen: stops very soon after the last sound · a breath or extra sound at the end ·
//             much louder or quieter than the rest · long silence at the start · long pause in the
//             middle · much slower or faster than the rest · speech-to-text heard something a bit different
//
// The report has a play button for each clip (and for the untrimmed original, when there is one), ticks
// the problems, and builds the command to re-record the ticked clips.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { audioFrames, FRAME_MS, freeDecoder, measure, noiseFloor, originalOf, segments, similarity, speechEnd } from './audio-lib.mjs';

const args = process.argv.slice(2);
const listArg = (name) => (args.find((a) => a.startsWith(`--${name}=`)) ?? '').slice(name.length + 3).split(',').filter(Boolean);
const manifest = JSON.parse(readFileSync('audio/manifest.json', 'utf8'));
const transcripts = existsSync('audio/transcripts.json') ? JSON.parse(readFileSync('audio/transcripts.json', 'utf8')) : {};
const okPath = 'audio/ok-clips.json';
const okClips = existsSync(okPath) ? JSON.parse(readFileSync(okPath, 'utf8')) : {};
// Clips you flagged in the app, with the audio they had then: a re-recorded clip is no longer flagged.
const flagsPath = 'audio/flagged-clips.json';
const flags = existsSync(flagsPath) ? JSON.parse(readFileSync(flagsPath, 'utf8')) : {};
const sha = (buf) => createHash('sha1').update(buf).digest('hex').slice(0, 12);

const letters = (t) => t.replace(/[^a-zà-úç]/gi, '').length;
const db = (x) => 20 * Math.log10(Math.max(x, 1e-6));

// ---- Measure every clip --------------------------------------------------------------------------
const clips = [];
for (const [id, m] of Object.entries(manifest)) {
  if (!existsSync(m.file)) continue;
  const buf = readFileSync(m.file);
  const n = audioFrames(buf).audio.length;
  const { rms: all, clipped } = await measure(buf);
  const rms = all.slice(0, n || all.length);
  const peak = Math.max(0, ...rms);
  const segs = segments(rms);
  const speech = rms.filter((r) => r > Math.max(0.02, peak * 0.12));
  const { end, breathAt } = speechEnd(rms);
  let lostEnding = false;
  if (existsSync(originalOf(m.file))) {
    const o = readFileSync(originalOf(m.file));
    const on = audioFrames(o).audio.length;
    if (on > n) lostEnding = speechEnd((await measure(o)).rms.slice(0, on)).end > n;
  }
  clips.push({
    id,
    m,
    audio: sha(buf),
    peak,
    clipped,
    frames: n,
    speechMs: speech.length * FRAME_MS,
    level: db(speech.reduce((a, b) => a + b, 0) / Math.max(1, speech.length)),
    startMs: (segs[0]?.start ?? 0) * FRAME_MS,
    tailMs: (n - end) * FRAME_MS,
    endsLoud: rms.length > 2 && (rms[rms.length - 1] + rms[rms.length - 2]) / 2 > peak * 0.2,
    breath: breathAt >= 0,
    longestGapMs: Math.max(0, ...segs.slice(1).map((s, k) => (s.start - segs[k].end - 1) * FRAME_MS)),
    floor: noiseFloor(rms),
    lostEnding,
  });
}
freeDecoder();
for (const id of listArg('flags')) {
  const c = clips.find((x) => x.id === id);
  if (c) flags[id] = c.audio;
}
const flagged = new Set(clips.filter((c) => flags[c.id] === c.audio).map((c) => c.id));
writeFileSync(flagsPath, JSON.stringify(Object.fromEntries([...flagged].map((id) => [id, flags[id]])), null, 2));

// ---- Compare with the rest of their kind ---------------------------------------------------------
const median = (xs) => {
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.floor(s.length / 2)] ?? 0;
};
const KIND = { w: 'word', s: 'sentence', v: 'verb form' };
const norms = {};
for (const k of Object.keys(KIND)) {
  const mine = clips.filter((c) => c.m.kind === k && c.peak >= 0.03);
  norms[k] = { level: median(mine.map((c) => c.level)), pace: median(mine.map((c) => c.speechMs / Math.max(1, letters(c.m.text)))) };
}

// ---- Decide what each clip needs ---------------------------------------------------------------
const rows = [];
for (const c of clips) {
  const problems = [];
  const checks = [];
  const t = c.m.text;
  const nl = letters(t);
  if (c.peak < 0.03) problems.push('Silent or nearly silent');
  else {
    if (c.speechMs < Math.min(350, 90 * nl)) problems.push(`Only ${Math.round(c.speechMs)} ms of speech`);
    if (c.endsLoud) problems.push('Cut off mid-sound at the end');
    if (c.lostEnding) problems.push('Trimming cut off the ending (re-trim fixes it)');
    if (c.clipped > 5) problems.push('Distorted: too loud in places');
    if (!c.lostEnding && !c.endsLoud && c.tailMs < 80)
      (c.m.padded ? checks : problems).push(c.m.padded ? 'Stops very soon after the last sound' : 'The recording stops too soon (re-recording fixes it)');
    if (c.breath) checks.push('A breath or extra sound at the end');
    const diff = c.level - norms[c.m.kind].level;
    if (Math.abs(diff) > 6) checks.push(`Much ${diff > 0 ? 'louder' : 'quieter'} than the other ${KIND[c.m.kind]}s (${diff > 0 ? '+' : ''}${diff.toFixed(0)} dB)`);
    if (c.startMs > 700) checks.push(`${(c.startMs / 1000).toFixed(1)} s of silence before it starts`);
    if (c.m.kind === 's' && c.longestGapMs > 650) checks.push(`A ${(c.longestGapMs / 1000).toFixed(1)} s pause in the middle`);
    if (nl >= 4) {
      const pace = c.speechMs / nl / norms[c.m.kind].pace;
      if (pace > 1.9) checks.push('Much slower or more drawn out than the rest');
      if (pace < 0.55) checks.push('Much faster than the rest');
    }
  }
  const tr = transcripts[c.id];
  let heard = null;
  if (tr && tr.audio === c.audio) {
    heard = tr.heard;
    const sim = similarity(t, heard);
    if (sim < 0.7) problems.push(`Speech-to-text heard something different (${Math.round(sim * 100)}% match)`);
    else if (sim < 0.85) checks.push(`Speech-to-text heard something a bit different (${Math.round(sim * 100)}% match)`);
  }
  if (flagged.has(c.id)) problems.unshift('You flagged it in the app');
  if (okClips[c.id] === c.audio && !flagged.has(c.id)) continue; // you listened and it's fine
  if (problems.length || checks.length) rows.push({ c, problems, checks, heard });
}

// Clips you marked as fine stay fine until they're re-recorded.
const okArg = listArg('ok');
if (okArg.length) {
  for (const id of okArg) {
    const c = clips.find((x) => x.id === id);
    if (c) okClips[id] = c.audio;
    delete flags[id];
  }
  writeFileSync(okPath, JSON.stringify(okClips, null, 2));
  writeFileSync(flagsPath, JSON.stringify(Object.fromEntries([...flagged].filter((id) => okArg.indexOf(id) < 0).map((id) => [id, flags[id] ?? null]).filter(([, a]) => a)), null, 2));
  console.log(`Marked ${okArg.length} clips as fine. Run node scripts/check-audio.mjs again for a fresh report.`);
  process.exit(0);
}

// ---- Report -----------------------------------------------------------------------------------
rows.sort((a, b) => b.problems.length - a.problems.length || b.checks.length - a.checks.length);
const esc = (s) => String(s).replace(/[&<>"]/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[ch]);
const rel = (f) => f.replace(/^audio\//, '');
const nProblems = rows.filter((r) => r.problems.length).length;
const transcribed = clips.filter((c) => transcripts[c.id]?.audio === c.audio).length;
const html = `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Bica audio check</title>
<style>
body{font:15px/1.45 -apple-system,system-ui,sans-serif;margin:24px auto;max-width:980px;padding:0 16px;color:#1d2433;background:#faf7f2}
h1{font-size:24px;margin:0 0 4px}.sub{color:#5b6475;margin:0 0 16px}
.bar{position:sticky;top:0;background:#faf7f2;padding:10px 0;border-bottom:1px solid #e4ddd2;display:flex;gap:8px;flex-wrap:wrap;align-items:center;z-index:2}
button{font:inherit;padding:7px 12px;border-radius:8px;border:1px solid #c9bfae;background:#fff;cursor:pointer}button.main{background:#1f4e79;color:#fff;border-color:#1f4e79}
.row{display:grid;grid-template-columns:28px 1fr auto;gap:10px;align-items:start;padding:12px 0;border-bottom:1px solid #ece6dc}
.pt{font-size:17px;font-weight:600}.id{color:#8a93a3;font-size:12px}.heard{color:#5b6475;font-size:13px}
.p{color:#b42318;font-size:13px}.c{color:#9a6700;font-size:13px}.players{display:flex;flex-direction:column;gap:4px;align-items:flex-end}
.players span{font-size:11px;color:#8a93a3}audio{height:32px;width:240px}
textarea{width:100%;height:70px;font:12px ui-monospace,monospace;margin-top:8px;display:none}
.hide{display:none}
</style></head><body>
<h1>Bica audio check</h1>
<p class="sub">${clips.length} clips checked · ${nProblems} with problems (ticked) · ${rows.length - nProblems} worth a listen · speech-to-text on ${transcribed} clips${transcribed ? '' : ' (run transcribe-audio.mjs to add it)'}.</p>
<div class="bar">
<button data-f="all">All ${rows.length}</button><button data-f="p">Problems ${nProblems}</button><button data-f="c">Worth a listen ${rows.length - nProblems}</button>
<span style="flex:1"></span>
<button class="main" id="redo">Copy re-record command (<b id="n">0</b>)</button><button id="ok">Copy command: unticked clips are fine</button>
<textarea id="out" readonly></textarea>
</div>
${rows
  .map(
    (r) => `<div class="row" data-k="${r.problems.length ? 'p' : 'c'}">
<input type="checkbox" value="${esc(r.c.id)}" ${r.problems.length ? 'checked' : ''}>
<div><div class="pt">${esc(r.c.m.text)}</div><div class="id">${esc(r.c.id)} · ${KIND[r.c.m.kind]}</div>
${r.heard !== null ? `<div class="heard">Heard: “${esc(r.heard)}”</div>` : ''}
${r.problems.map((p) => `<div class="p">● ${esc(p)}</div>`).join('')}${r.checks.map((p) => `<div class="c">○ ${esc(p)}</div>`).join('')}</div>
<div class="players"><audio controls preload="none" src="${esc(rel(r.c.m.file))}"></audio>${
      existsSync(originalOf(r.c.m.file)) ? `<span>original, before trimming</span><audio controls preload="none" src="${esc(rel(originalOf(r.c.m.file)))}"></audio>` : ''
    }</div></div>`,
  )
  .join('\n')}
<script>
const boxes=[...document.querySelectorAll('input[type=checkbox]')];
const ticked=()=>boxes.filter(b=>b.checked).map(b=>b.value);
const count=()=>{document.getElementById('n').textContent=ticked().length};
boxes.forEach(b=>b.addEventListener('change',count));count();
document.querySelectorAll('[data-f]').forEach(btn=>btn.onclick=()=>{const f=btn.dataset.f;document.querySelectorAll('.row').forEach(r=>r.classList.toggle('hide',f!=='all'&&r.dataset.k!==f))});
const out=document.getElementById('out');
function give(cmd){out.style.display='block';out.value=cmd;out.select();try{navigator.clipboard.writeText(cmd).catch(()=>{})}catch(e){}try{document.execCommand('copy')}catch(e){}}
document.getElementById('redo').onclick=()=>{const ids=ticked();if(!ids.length)return give('Tick the clips to re-record first.');give('ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/make-audio.mjs --redo='+ids.join(',')+' && node scripts/trim-audio.mjs && node scripts/check-audio.mjs')};
document.getElementById('ok').onclick=()=>{const ids=boxes.filter(b=>!b.checked).map(b=>b.value);if(!ids.length)return give('Untick the clips that sound fine first.');give('node scripts/check-audio.mjs --ok='+ids.join(','))};
</script></body></html>`;
writeFileSync('audio/report.html', html);

console.log(`${clips.length} clips checked: ${nProblems} with problems, ${rows.length - nProblems} worth a listen.`);
if (!transcribed) console.log('Tip: run transcribe-audio.mjs first to also catch mumbled or wrong words.');
console.log('Open the report: open audio/report.html');
