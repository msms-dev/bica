// Uploads new clips from audio/ to the bica-audio R2 bucket and lists them in src/content/clips.ts,
// so the app plays them instead of the phone's voice.
//
// Usage (on the Mac, in the bica folder): node scripts/upload-audio.mjs
// Keys come from ~/.secrets/bica-r2.env (never from the repo).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { homedir } from 'node:os';
import { S3Client, PutObjectCommand } from '@aws-sdk/client-s3';

const envPath = `${homedir()}/.secrets/bica-r2.env`;
const env = Object.fromEntries(
  readFileSync(envPath, 'utf8')
    .split('\n')
    .filter((l) => l.includes('='))
    .map((l) => [l.slice(0, l.indexOf('=')).trim(), l.slice(l.indexOf('=') + 1).trim()]),
);
for (const k of ['R2_ENDPOINT', 'R2_ACCESS_KEY_ID', 'R2_SECRET_ACCESS_KEY', 'R2_BUCKET', 'R2_PUBLIC']) {
  if (!env[k]) throw new Error(`${k} is missing from ${envPath}`);
}

const s3 = new S3Client({
  region: 'auto',
  endpoint: env.R2_ENDPOINT,
  credentials: { accessKeyId: env.R2_ACCESS_KEY_ID, secretAccessKey: env.R2_SECRET_ACCESS_KEY },
});

const manifestPath = 'audio/manifest.json';
if (!existsSync(manifestPath)) throw new Error('No clips yet. Run scripts/make-audio.mjs first.');
const manifest = JSON.parse(readFileSync(manifestPath, 'utf8'));

const todo = Object.entries(manifest).filter(([, m]) => !m.uploaded && existsSync(m.file));
console.log(`${todo.length} clips to upload.`);
let n = 0;
for (const [id, m] of todo) {
  const key = m.file.replace(/^audio\//, '');
  await s3.send(
    new PutObjectCommand({
      Bucket: env.R2_BUCKET,
      Key: key,
      Body: readFileSync(m.file),
      ContentType: 'audio/mpeg',
      CacheControl: 'public, max-age=31536000, immutable',
    }),
  );
  m.uploaded = true;
  n += 1;
  if (n % 20 === 0 || n === todo.length) console.log(`${n}/${todo.length}`);
  writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
}

// Check one clip is publicly reachable.
const sample = Object.values(manifest).find((m) => m.uploaded);
if (sample) {
  const res = await fetch(`${env.R2_PUBLIC}/${sample.file.replace(/^audio\//, '')}`, { method: 'HEAD' });
  console.log(`Public link check: ${res.status === 200 ? 'OK' : `HTTP ${res.status}, is public access on for the bucket?`}`);
}

// The app's list of clips: id → path in the bucket. Each path carries a hash, so re-made clips get new URLs.
const lines = Object.entries(manifest)
  .filter(([, m]) => m.uploaded)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([id, m]) => `  '${id}': '${m.file.replace(/^audio\//, '')}',`);
writeFileSync(
  'src/content/clips.ts',
  `// Generated audio clips on R2, by word or sentence id → path in the bica-audio bucket.\n// Written by scripts/upload-audio.mjs. Do not edit by hand.\nexport const CLIPS: Record<string, string> = {\n${lines.join('\n')}\n};\n`,
);
const timingLines = Object.entries(manifest)
  .filter(([, m]) => m.uploaded && m.timings)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([id, m]) => `  '${id}': [${m.timings.join(', ')}],`);
writeFileSync(
  'src/content/timings.ts',
  `// When each word starts in each sentence clip, in milliseconds, by sentence id.\n// Written by scripts/upload-audio.mjs from the timings ElevenLabs returns. Do not edit by hand.\nexport const TIMINGS: Record<string, number[]> = {\n${timingLines.join('\n')}\n};\n`,
);
console.log(`src/content/clips.ts lists ${lines.length} clips, timings.ts has ${timingLines.length} sentences.`);
console.log('Commit both and push: git add src/content && git commit -m "Voice clips" && git push');
