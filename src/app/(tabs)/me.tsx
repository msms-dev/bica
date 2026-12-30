// Me: progress and settings.
import { useState } from 'react';
import { useRouter } from 'expo-router';
import { Pressable, Share, Text, View } from 'react-native';
import { ALL_STOPS } from '../../course/index.ts';
import { useStore } from '../../engine/store.tsx';
import { streakDays, xpTotal } from '../../engine/learner.ts';
import { sayItAvailable } from '../../engine/features.ts';
import { applyReminder, reminderTimes } from '../../engine/reminders.ts';
import { Button, Muted, Screen, Segmented } from '../../components/ui.tsx';
import { PlayButtons } from '../../components/bica.tsx';
import { feedback } from '../../audio/sfx.ts';
import { colors, fonts, radius } from '../../theme/tokens.ts';
import { Guarda } from '../../components/Guarda.tsx';
import { PLACES, unitsOfPlace } from '../../course/places.ts';
import { currentPlaceIndex } from '../../engine/journey.ts';
import type { PackId } from '../../course/types.ts';

export default function MeScreen() {
  const router = useRouter();
  const { state, updateSettings, resetAll } = useStore();
  const [confirmReset, setConfirmReset] = useState(false);
  const [reminderNote, setReminderNote] = useState('');
  const s = state.settings;

  return (
    <Screen grid>
      <Passport />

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
              kind="bad" style={{ flex: 1 }}
            />
          </View>
        ) : (
          <Button kind="secondary" label="Reset progress" onPress={() => setConfirmReset(true)} />
        )}
      </View>
    </Screen>
  );
}

/** Your passport: how far you've come, and a stamp for every place. Tap a stamp to see its postcard. */
function Passport() {
  const router = useRouter();
  const { state, now } = useStore();
  const streak = streakDays(state, now);
  const stops = Object.keys(state.stops).length;
  const words = Object.keys(state.words).length;
  const here = currentPlaceIndex(state);
  const done = (i: number) => unitsOfPlace(PLACES[i]).every((u) => u.stops.every((x) => state.stops[x.id]));
  return (
    <View style={{ backgroundColor: colors.accent, borderRadius: radius.xl, borderBottomWidth: 5, borderColor: colors.accentDark, padding: 18, gap: 14 }}>
      <View style={{ flexDirection: 'row', alignItems: 'flex-start', gap: 10 }}>
        <View style={{ flex: 1, gap: 2 }}>
          <Text style={{ fontFamily: fonts.cond, fontSize: 15, color: '#BFD3EC' }}>Passaporte</Text>
          <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 26, color: colors.onAccent }}>
            Your journey
          </Text>
        </View>
        <Guarda size={52} still tappable={false} />
      </View>
      <Text style={{ fontFamily: fonts.sansMedium, fontSize: 16, lineHeight: 22, color: colors.onAccent }}>
        {streak > 0 ? `${streak} day${streak === 1 ? '' : 's'} in a row. ` : ''}
        {stops} of {ALL_STOPS.length} stops, {words} words and {xpTotal(state)} XP so far.
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
        {PLACES.map((p, i) => {
          const isDone = done(i);
          const isHere = i === here && !isDone;
          if (!isDone && !isHere) return null;
          return (
            <Pressable
              key={p.id}
              accessibilityRole="button"
              accessibilityLabel={isDone ? `${p.name} stamp. Open its postcard` : `${p.name}, you're here. Open its postcard`}
              onPress={() => router.push({ pathname: '/arrive/[id]', params: { id: p.id, look: '1' } })}
              style={({ pressed }) => ({
                transform: [{ rotate: `${[-4, 3, -2, 5, -5, 2][i % 6]}deg` }],
                borderWidth: 2,
                borderStyle: isDone ? 'solid' : 'dashed',
                borderColor: isDone ? '#F4E3A1' : '#8FB2DE',
                borderRadius: 8,
                paddingHorizontal: 12,
                paddingVertical: 6,
                minWidth: 88,
                alignItems: 'center',
                opacity: pressed ? 0.7 : 1,
              })}
            >
              <Text style={{ fontFamily: fonts.condBold, fontSize: 16, color: isDone ? '#F4E3A1' : '#BFD3EC' }}>{p.name}</Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const card = { backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, padding: 16, gap: 10 } as const;
const h = { fontFamily: fonts.bold, fontSize: 16, color: colors.ink } as const;
