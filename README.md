# Bica

A European Portuguese course for iPhone and Android, built with Expo. Every lesson starts from a whole sentence, then zooms into each word. Design and plans live in the Apps project: *European Portuguese app: architecture blueprint* and *European Portuguese app: syllabus for review*.

Status: Bica's own screens (Line, Map, Gym, Me, sentence-first lessons) and Units 0–4. Units 5–12 show as coming soon. Audio uses the phone's European Portuguese voice until the Bica voice clips are generated.

## Setup on your Mac (first time)

### 1. Get the code

```bash
cd ~/Projects            # or wherever Monty lives
git clone https://github.com/msms-dev/bica.git
cd bica
npm install
```

### 2. Check Rodrigo's voice

Uses the same ElevenLabs key as Monty (`~/.secrets/elevenlabs_key`).

```bash
ELEVENLABS_API_KEY=$(cat ~/.secrets/elevenlabs_key) node scripts/voice-test.mjs
```

This makes 10 clips in `audio-test/` at speed 0.85. To try another speed, add it at the end (`… voice-test.mjs 0.8`). Send the clips to the tutor to confirm the accent is European. The speed you settle on goes in `scripts/voice.config.json`.

### 3. Link the Expo project

```bash
npx eas-cli@latest login               # same Expo account as Monty
npx eas-cli@latest init                # creates the Bica project, adds its id to app.json
npx eas-cli@latest update:configure    # adds the update URL to app.json
git commit -am "Link Bica to Expo" && git push
```

### 4. Run it on your iPhone with Expo Go (now)

Install **Expo Go** on the iPhone from the App Store and sign in with the same Expo account. With the Mac and iPhone on the same Wi-Fi:

```bash
npm run go
```

Point the iPhone Camera at the QR code and tap the banner. Bica opens in Expo Go. Everything works except Say it, which shows "Coming soon", because Expo Go doesn't include speech recognition.

### 4a. On the phone without the laptop (Expo Go, like Monty)

```bash
npx eas-cli@latest update --channel main --environment production --message "First version"
```

On the iPhone, open Expo Go signed in to the same Expo account, then open the link that `eas update` printed (or go to the update on expo.dev, tap **Preview**, and scan the QR code with the Camera). Bica opens over mobile data, with no laptop, and stays in Expo Go's recent projects. Run the same command whenever there's something new; your progress is kept.

### 4b. Bica's own build (once you have an Apple Developer account)

```bash
npx expo install expo-dev-client
npx eas-cli@latest build --profile development --platform ios
```

It asks you to sign in to your Apple Developer account and register your iPhone (scan the QR code it shows). The build runs in the cloud for about 15–20 minutes, then gives a link: open it on the iPhone to install Bica. If iOS asks, turn on Settings → Privacy & Security → Developer Mode. From then on, run `npx expo start` (not `npm run go`) and open Bica instead of Expo Go.

Say it switches on by itself in this build: `src/engine/features.ts` checks whether the speech module is present. Nothing needs changing in the code.

### 5. Audio hosting (before the first audio batch)

In Cloudflare: R2 → Create bucket → `bica-audio`. In the bucket's Settings, turn on public access (R2.dev subdomain) and copy the public URL. Then make `~/.secrets/bica-r2.env`, in the same format as Monty's `~/.secrets/r2.env`:

```
R2_ENDPOINT=https://<account-id>.r2.cloudflarestorage.com
R2_ACCESS_KEY_ID=...
R2_SECRET_ACCESS_KEY=...
R2_BUCKET=bica-audio
R2_PUBLIC=https://pub-....r2.dev
```

If Monty's R2 token covers all buckets, the endpoint and keys are the same as Monty's.

## Releasing

Same loop as Monty: push to `main`, `git pull` on the Mac, then

```bash
npx eas-cli@latest update --channel main --environment production --message "…"
```

A native change (new native module, `app.json` plugins, icons) needs a new build instead.

## Checks before every push

```bash
npx tsc --noEmit
npm test
npx expo lint
```

### Checking the audio

`audio/originals/` keeps every untouched recording, and trimming always starts from it. Clips trimmed before 29 Dec 2026 can get their originals back from ElevenLabs history (free).

```bash
K=$(cat ~/.secrets/elevenlabs_key)
ELEVENLABS_API_KEY=$K node scripts/recover-audio.mjs        # originals for clips trimmed by the old rules
node scripts/trim-audio.mjs                                  # re-trims everything with the new rules
node scripts/transcribe-audio.mjs --dry-run                  # how many minutes speech-to-text would cover
ELEVENLABS_API_KEY=$K node scripts/transcribe-audio.mjs      # what each clip actually says
ELEVENLABS_API_KEY=$K node scripts/make-audio.mjs --redo-abrupt   # re-records clips the voice ended too soon
node scripts/trim-audio.mjs
node scripts/check-audio.mjs && open audio/report.html       # the report: listen, tick, copy the command
node scripts/upload-audio.mjs
```

In the app, long-press Hear it (or a verb form) to flag a clip. Me → Sounds to fix → Send the list gives you a `check-audio.mjs --flags=…` command that puts those clips at the top of the report. In the report, “Copy re-record command” re-records the ticked clips; “unticked clips are fine” stops the rest showing until they're re-recorded.
