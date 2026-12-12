// Makes 10 test clips with Rodrigo so the tutor can confirm the accent and the speed
// before any batch audio is generated.
// Usage: ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/voice-test.mjs [speed] [voiceId] [modelId]
// Writes audio-test/<voiceId>/01.mp3 … 10.mp3 (gitignored). Speed (0.7–1.2), voice id and model id (e.g. eleven_v3) override the config.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const config = JSON.parse(readFileSync(new URL('./voice.config.json', import.meta.url), 'utf8'));
const speed = process.argv[2] ? Number(process.argv[2]) : config.settings.speed;
const voiceId = process.argv[3] ?? config.voiceId;
const modelId = process.argv[4] ?? config.modelId;
const dir = `audio-test/${voiceId}-${modelId}-${speed}`;

const key = process.env.ELEVENLABS_API_KEY;
if (!key) throw new Error('Set ELEVENLABS_API_KEY first, for example: ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key)');

const SENTENCES = [
  'Bom dia, chamo-me Maxwell.',
  'Quero um café, por favor.',
  'Eu não gosto de sopa fria.',
  'A sopa está quente.',
  'O pão está na mesa da cozinha.',
  'Onde é que compras o peixe?',
  'Amanhã vou cozinhar bacalhau.',
  'Estou a cozinhar o jantar.',
  'Ontem comi peixe grelhado no restaurante.',
  'Se tiver tempo, gostava de aprender a fazer pastéis de nata.',
];

mkdirSync(dir, { recursive: true });
for (const [i, text] of SENTENCES.entries()) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': key, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      text,
      model_id: modelId,
      voice_settings: { ...config.settings, speed },
    }),
  });
  if (!res.ok) throw new Error(`${res.status} ${await res.text()}`);
  const file = `${dir}/${String(i + 1).padStart(2, '0')}.mp3`;
  writeFileSync(file, Buffer.from(await res.arrayBuffer()));
  console.log(`${file}  ${text}`);
}
console.log(`Done: voice ${voiceId}, model ${modelId}, speed ${speed}. Open the folder with: open ${dir}`);
