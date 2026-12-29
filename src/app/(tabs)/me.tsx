// Me: progress and settings.
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Share, Text, View } from 'react-native';
import { ALL_STOPS } from '../../course/index.ts';
import { useStore } from '../../engine/store.tsx';
import { streakDays, xpTotal } from '../../engine/learner.ts';
import { sayItAvailable } from '../../engine/features.ts';
import { applyReminder, reminderTimes } from '../../engine/reminders.ts';
import { Button, Muted, Screen, Segmented } from '../../components/ui.tsx';
import { PlayButtons } from '../../components/bica.tsx';
import { feedback } from '../../audio/sfx.ts';
import { colors, fonts, radius } from '../../theme/tokens.ts';
import type { PackId } from '../../course/types.ts';

export default function MeScreen() {
  const router = useRouter();
  const { state, now, updateSettings, resetAll } = useStore();
  const [confirmReset, setConfirmReset] = useState(false);
  const [reminderNote, setReminderNote] = useState('');
  const s = state.settings;

  return (
    <Screen grid>
      <Text style={{ fontFamily: fonts.serif, fontSize: 26, color: colors.accent }}>Eu</Text>

      <View style={{ flexDirection: 'row', gap: 8 }}>
        <Stat label="Streak" value={`${streakDays(state, now)}`} />
        <Stat label="XP" value={`${xpTotal(state)}`} />
        <Stat label="Words" value={`${Object.keys(state.words).length}`} />
        <Stat label="Stops" value={`${Object.keys(state.stops).length}/${ALL_STOPS.length}`} />
      </View>

      <Button kind="secondary" label="Replay the welcome tour" onPress={() => router.push('/tour')} />

      <View style={card}>
        <Text style={h}>Theme words</Text>
        <Muted>Example words lean towards what you're interested in. The grammar order stays the same.</Muted>
        <Segmented<PackId | 'none'>
          label="Theme words"
          value={s.pack}
          onChange={(pack) => updateSettings({ pack })}
          options={[
            { value: 'food', label: 'Food' },
            { value: 'travel', label: 'Travel' },
            { value: 'work', label: 'Work' },
            { value: 'family', label: 'Family' },
            { value: 'none', label: 'Mix' },
          ]}
        />
        <Muted>
          {s.pack === 'food' || s.pack === 'none'
            ? 'The course examples already use plenty of food and everyday words.'
            : 'Lessons add extra example sentences with these words, and they come into your Gym too.'}
        </Muted>
      </View>

      <View style={card}>
        <Text style={h}>Slow button speed</Text>
        <Muted>Audio is already recorded slowly. The slow button slows it further.</Muted>
        <Segmented<number>
          label="Slow speed"
          value={s.slowRate}
          onChange={(slowRate) => updateSettings({ slowRate })}
          options={[
            { value: 0.6, label: '0.6×' },
            { value: 0.75, label: '0.75×' },
            { value: 0.9, label: '0.9×' },
          ]}
        />
        <PlayButtons text="Bom dia, chamo-me Maxwell." compact />
      </View>

      <View style={card}>
        <Text style={h}>Sounds and vibration</Text>
        <Muted>A bell for a right answer, a buzz for a wrong one, and the tram bell when you finish a stop.</Muted>
        <Segmented<'on' | 'off'>
          label="Sounds and vibration"
          value={s.feedback ? 'on' : 'off'}
          onChange={(v) => {
            updateSettings({ feedback: v === 'on' });
            if (v === 'on') setTimeout(() => feedback('right'), 50);
          }}
          options={[
            { value: 'on', label: 'On' },
            { value: 'off', label: 'Off' },
          ]}
        />
      </View>

      <View style={card}>
        <Text style={h}>Daily goal</Text>
        <Segmented<number>
          label="Daily goal"
          value={s.dailyGoal}
          onChange={(dailyGoal) => updateSettings({ dailyGoal })}
          options={[
            { value: 20, label: '20 XP' },
            { value: 30, label: '30 XP' },
            { value: 50, label: '50 XP' },
          ]}
        />
      </View>

      <View style={card}>
        <Text style={h}>Daily reminder</Text>
        <Segmented<string>
          label="Daily reminder"
          value={s.reminder}
          onChange={async (reminder) => {
            updateSettings({ reminder });
            const ok = await applyReminder(reminder).catch(() => false);
            setReminderNote(ok ? '' : 'Allow notifications for Bica in Settings to get reminders.');
          }}
          options={reminderTimes.map((t) => ({ value: t, label: t === 'off' ? 'Off' : t }))}
        />
        {reminderNote ? <Muted>{reminderNote}</Muted> : null}
      </View>

      <View style={card}>
        <Text style={h}>Sounds to fix</Text>
        <Muted>
          Long-press Hear it (or a verb form) when a recording sounds wrong, ends too soon or isn’t clear. It goes on this list; send
          the list to your Mac and re-record them there.
        </Muted>
        {(s.flaggedClips ?? []).length ? (
          <>
            {(s.flaggedClips ?? []).map((f) => (
              <Text key={f.id} style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.ink }}>
                {f.text}
              </Text>
            ))}
            <Button
              label={`Send the list (${(s.flaggedClips ?? []).length})`}
              onPress={() => {
                const list = s.flaggedClips ?? [];
                void Share.share({
                  message: [
                    'Bica sounds to fix:',
                    ...list.map((f) => `• ${f.text}`),
                    '',
                    'In the bica folder on the Mac:',
                    `node scripts/check-audio.mjs --flags=${list.map((f) => f.id).join(',')}`,
                  ].join('\n'),
                });
              }}
            />
            <Button kind="secondary" label="Clear the list" onPress={() => updateSettings({ flaggedClips: [] })} />
          </>
        ) : (
          <Muted>Nothing flagged.</Muted>
        )}
      </View>

      <View style={card}>
        <Text style={h}>Say it</Text>
        <Muted>
          {sayItAvailable
            ? 'On. Speaking practice uses your phone’s speech recognition, set to European Portuguese.'
            : 'Coming soon. Speaking practice switches on when Bica has its own app build.'}
        </Muted>
      </View>

      <View style={card}>
        <Text style={h}>Reset progress</Text>
        <Muted>Clears finished stops, the Gym and XP. Settings stay.</Muted>
        {confirmReset ? (
          <View style={{ flexDirection: 'row', gap: 8 }}>
            <Button kind="secondary" label="Cancel" onPress={() => setConfirmReset(false)} style={{ flex: 1 }} />
            <Button
              label="Yes, reset"
              onPress={() => {
                resetAll();
                setConfirmReset(false);
              }}
              style={{ flex: 1, backgroundColor: colors.bad }}
            />
          </View>
        ) : (
          <Button kind="secondary" label="Reset progress" onPress={() => setConfirmReset(true)} />
        )}
      </View>
    </Screen>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <View style={{ flex: 1, backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.md, padding: 10, alignItems: 'center' }}>
      <Text style={{ fontFamily: fonts.sansSemi, fontSize: 18, color: colors.ink }}>{value}</Text>
      <Muted>{label}</Muted>
    </View>
  );
}

const card = { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: radius.lg, padding: 16, gap: 10 } as const;
const h = { fontFamily: fonts.sansSemi, fontSize: 16, color: colors.ink } as const;
