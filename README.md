# Bica

A European Portuguese course for iPhone and Android, built with Expo. Every lesson starts from a whole sentence, then zooms into each word. Design and plans live in the Apps project: *European Portuguese app: architecture blueprint* and *European Portuguese app: syllabus for review*.

Status: the app shell is a copy of Monty renamed to Bica. Monty's lessons are still inside it until the Bica screens and content replace them.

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

### 4. Development build (needed for Say it)

Say it uses speech recognition, which Expo Go does not include, so Bica runs in its own development build.

```bash
npx eas-cli@latest build --profile development --platform ios
```

It asks you to sign in to your Apple Developer account and register your iPhone (scan the QR code it shows). The build runs in the cloud for about 15–20 minutes, then gives a link: open it on the iPhone to install Bica. If iOS asks, turn on Settings → Privacy & Security → Developer Mode.

Then, with the Mac and iPhone on the same Wi-Fi:

```bash
npx expo start
```

Open Bica on the phone and it connects to the Mac.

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
