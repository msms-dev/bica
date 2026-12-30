// Settings, opened from Me: one short list grouped into Learning, Sound and Help. Each row shows its
// current value; tapping it opens a sheet to change it. Sounds to fix appears only when something is flagged.
import React, { useState } from 'react';
import { Pressable, Share, Text, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useStore } from '../engine/store.tsx';
import { applyReminder, reminderTimes } from '../engine/reminders.ts';
import { goalStops, XP } from '../engine/learner.ts';
import { feedback } from '../audio/sfx.ts';
import { BackHeader, Button, Screen } from '../components/ui.tsx';
import { PlayButtons } from '../components/bica.tsx';
import { Option, SettingRow, Sheet } from '../components/Sheet.tsx';
import { PACK_NAMES } from '../course/packs.ts';
import type { PackId } from '../course/types.ts';
import { colors, fonts, radius } from '../theme/tokens.ts';

type Open = 'pack' | 'goal' | 'reminder' | 'slow' | 'sounds' | 'flags' | 'reset' | null;

const PACKS: { value: PackId | 'none'; label: string }[] = [
  { value: 'food', label: 'Food' },
  { value: 'travel', label: 'Travel' },
  { value: 'work', label: 'Work' },
  { value: 'family', label: 'Family' },
  { value: 'none', label: 'A mix' },
];
const GOALS = [1, 2, 3];
const SLOW = [
  { value: 0.6, label: '0.6×', detail: 'Slowest' },
  { value: 0.75, label: '0.75×', detail: 'Slower' },
  { value: 0.9, label: '0.9×', detail: 'A little slower' },
];

export default function SettingsScreen() {
  const router = useRouter();
  const { state, updateSettings, resetAll } = useStore();
  const s = state.settings;
  const [open, setOpen] = useState<Open>(null);
  const [reminderNote, setReminderNote] = useState('');
  const close = () => setOpen(null);
  const flags = s.flaggedClips ?? [];
  const packLabel = PACKS.find((p) => p.value === s.pack)?.label ?? 'A mix';
  const stops = goalStops(s.dailyGoal);

  return (
    <Screen grid>
      <BackHeader crumb="Me" />
      <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 30, color: colors.accent }}>
        Settings
      </Text>

      <Group title="Learning">
        <SettingRow first title="Example words" sub="Lessons lean towards what you like" value={packLabel} onPress={() => setOpen('pack')} />
        <SettingRow title="Daily goal" value={`${stops} stop${stops === 1 ? '' : 's'}`} onPress={() => setOpen('goal')} />
        <SettingRow title="Reminder" value={s.reminder === 'off' ? 'Off' : s.reminder} onPress={() => setOpen('reminder')} />
      </Group>

      <Group title="Sound">
        <SettingRow first title="Slow speed" sub="For the Slow button" value={`${s.slowRate}×`} onPress={() => setOpen('slow')} />
        <SettingRow title="Sounds and vibration" sub="Chimes, bell and buzz" value={s.feedback ? 'On' : 'Off'} onPress={() => setOpen('sounds')} />
      </Group>

      <Group title="Help">
        <SettingRow first title="Replay the welcome tour" onPress={() => router.push('/tour')} />
      </Group>

      {flags.length ? (
        <Group title="For testing">
          <SettingRow first title="Sounds to fix" sub="Clips you long-pressed. Send the list to your Mac." value={String(flags.length)} onPress={() => setOpen('flags')} />
        </Group>
      ) : null}

      <Pressable accessibilityRole="button" onPress={() => setOpen('reset')} style={{ minHeight: 52, alignItems: 'center', justifyContent: 'center', marginTop: 6 }}>
        <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: colors.badInk }}>Reset progress</Text>
      </Pressable>

      <Sheet visible={open === 'pack'} title="Example words" text="Example sentences lean towards what you're interested in. The grammar and the order you learn it stay the same." onClose={close}>
        {PACKS.map((p) => (
          <Option key={p.value} label={p.label} on={s.pack === p.value} onPress={() => updateSettings({ pack: p.value })} />
        ))}
        <Text style={{ fontFamily: fonts.sans, fontSize: 14, lineHeight: 20, color: colors.muted }}>
          {s.pack === 'food' || s.pack === 'none'
            ? 'The course already uses plenty of food and everyday words.'
            : `Lessons add extra ${PACK_NAMES[s.pack as PackId].toLowerCase()} sentences, and they come into your Gym too.`}
        </Text>
      </Sheet>

      <Sheet visible={open === 'goal'} title="Daily goal" text="How many stops a day count as a good day. Practice in the Gym counts towards it too." onClose={close}>
        {GOALS.map((n) => (
          <Option key={n} label={`${n} stop${n === 1 ? '' : 's'} a day`} detail={n === 1 ? 'About 5 minutes' : n === 2 ? 'About 10 minutes' : 'About 15 minutes'} on={stops === n} onPress={() => updateSettings({ dailyGoal: n * XP.stop })} />
        ))}
      </Sheet>

      <Sheet visible={open === 'reminder'} title="Reminder" text="A nudge once a day if you haven't ridden yet." onClose={close}>
        {reminderTimes.map((t) => (
          <Option
            key={t}
            label={t === 'off' ? 'Off' : t}
            on={s.reminder === t}
            onPress={async () => {
              updateSettings({ reminder: t });
              const ok = await applyReminder(t).catch(() => false);
              setReminderNote(ok ? '' : 'Allow notifications for Bica in your phone’s Settings to get reminders.');
            }}
          />
        ))}
        {reminderNote ? <Text style={{ fontFamily: fonts.sansMedium, fontSize: 14, color: colors.badInk }}>{reminderNote}</Text> : null}
      </Sheet>

      <Sheet visible={open === 'slow'} title="Slow speed" text="The audio is already recorded slowly. The Slow button slows it down further." onClose={close}>
        {SLOW.map((o) => (
          <Option key={o.value} label={o.label} detail={o.detail} on={s.slowRate === o.value} onPress={() => updateSettings({ slowRate: o.value })} />
        ))}
        <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink, marginTop: 4 }}>Try it</Text>
        <PlayButtons text="Bom dia, chamo-me Maxwell." />
      </Sheet>

      <Sheet visible={open === 'sounds'} title="Sounds and vibration" text="A rising chime for right answers, a soft buzz for wrong ones, and the tram bell when you finish a stop." onClose={close}>
        <Option label="On" on={s.feedback} onPress={() => {
          updateSettings({ feedback: true });
          setTimeout(() => feedback('right'), 50);
        }} />
        <Option label="Off" on={!s.feedback} onPress={() => updateSettings({ feedback: false })} />
      </Sheet>

      <Sheet visible={open === 'flags'} title="Sounds to fix" text="Clips you long-pressed because they sound wrong, end too soon or aren't clear. Send the list to your Mac and re-record them there." onClose={close}>
        <View style={{ backgroundColor: colors.surfaceInset, borderRadius: radius.md, padding: 12, gap: 6 }}>
          {flags.map((f) => (
            <Text key={f.id} style={{ fontFamily: fonts.sans, fontSize: 15, color: colors.ink }}>
              {f.text}
            </Text>
          ))}
        </View>
        <Button
          label={`Send the list (${flags.length})`}
          onPress={() => {
            void Share.share({
              message: ['Bica sounds to fix:', ...flags.map((f) => `• ${f.text}`), '', 'In the bica folder on the Mac:', `node scripts/check-audio.mjs --flags=${flags.map((f) => f.id).join(',')}`].join('\n'),
            });
          }}
        />
        <Button
          kind="secondary"
          label="Clear the list"
          onPress={() => {
            updateSettings({ flaggedClips: [] });
            close();
          }}
        />
      </Sheet>

      <Sheet visible={open === 'reset'} title="Reset progress?" text="This clears finished stops, the Gym, your streak and your passport stamps. Settings stay. It can't be undone." onClose={close}>
        <Button
          kind="bad"
          label="Yes, reset everything"
          onPress={() => {
            resetAll();
            close();
          }}
        />
        <Button kind="secondary" label="Keep my progress" onPress={close} />
      </Sheet>
    </Screen>
  );
}

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8, marginTop: 6 }}>
      <Text accessibilityRole="header" style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.ink }}>
        {title}
      </Text>
      <View style={{ backgroundColor: colors.surface, borderRadius: radius.lg, borderBottomWidth: 3, borderColor: colors.ledge, overflow: 'hidden' }}>{children}</View>
    </View>
  );
}
