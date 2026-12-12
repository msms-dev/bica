// Feature switches.
//
// Say it needs speech recognition, a native module that Expo Go does not include.
// It turns on by itself in Bica's own build (EAS development, preview or production build)
// and shows "Coming soon" in Expo Go. To force it off everywhere, set
// "extra": { "features": { "sayIt": false } } in app.json.
import { requireOptionalNativeModule } from 'expo';
import Constants from 'expo-constants';

type Features = { sayIt?: boolean };

const configured = (Constants.expoConfig?.extra?.features ?? {}) as Features;

/** True when Say it can run: allowed in app.json and the speech module is in this build. */
export const sayItAvailable: boolean =
  configured.sayIt !== false && requireOptionalNativeModule('ExpoSpeechRecognition') != null;
