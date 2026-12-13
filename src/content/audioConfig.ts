// Where Bica's audio lives. Clips are uploaded by the audio scripts to the bica-audio R2 bucket.
// AUDIO_VERSION is added to every URL (?v=) so phones fetch re-generated clips.
export const AUDIO_BASE_URL = 'https://pub-65745abc129c4c298899aa301e4a2bf8.r2.dev';
export const AUDIO_VERSION = 2;

export const audioUrl = (path: string) => `${AUDIO_BASE_URL}/${path}?v=${AUDIO_VERSION}`;
