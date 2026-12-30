import React, { useEffect, useState } from 'react';
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type TextStyle,
  type ViewStyle,
  Keyboard,
  Platform,
  type ScrollViewInstance,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter, type Href } from 'expo-router';
import Svg, { Path } from 'react-native-svg';
import { colors, fonts, radius, space } from '../theme/tokens.ts';

type TxtProps = { children?: React.ReactNode; style?: StyleProp<TextStyle>; numberOfLines?: number; selectable?: boolean };

export const H1 = ({ children, style }: TxtProps) => (
  <Text accessibilityRole="header" style={[s.h1, style]}>
    {children}
  </Text>
);
export const H2 = ({ children, style }: TxtProps) => (
  <Text accessibilityRole="header" style={[s.h2, style]}>
    {children}
  </Text>
);
export const Body = ({ children, style, numberOfLines }: TxtProps) => (
  <Text style={[s.body, style]} numberOfLines={numberOfLines}>
    {children}
  </Text>
);
export const Soft = ({ children, style, numberOfLines }: TxtProps) => (
  <Text style={[s.body, { color: colors.inkSoft, fontSize: 14 }, style]} numberOfLines={numberOfLines}>
    {children}
  </Text>
);
export const Muted = ({ children, style, numberOfLines }: TxtProps) => (
  <Text style={[s.muted, style]} numberOfLines={numberOfLines}>
    {children}
  </Text>
);
export const Mono = ({ children, style, numberOfLines }: TxtProps) => (
  <Text style={[s.mono, style]} numberOfLines={numberOfLines}>
    {children}
  </Text>
);
export const Kicker = ({ children, style }: TxtProps) => <Text style={[s.kicker, style]}>{children}</Text>;
/** Small uppercase section label, e.g. "Formula". */
export const Label = ({ children, style, color }: TxtProps & { color?: string }) => (
  <Text accessibilityRole="header" style={[s.label, color ? { color } : null, style]}>
    {children}
  </Text>
);

function useKeyboardOpen(): boolean {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const show = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillShow' : 'keyboardDidShow', () => setOpen(true));
    const hide = Keyboard.addListener(Platform.OS === 'ios' ? 'keyboardWillHide' : 'keyboardDidHide', () => setOpen(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  return open;
}

export function Screen({
  children,
  footer,
  header,
  scroll = true,
  pad = true,
  grid = false,
  scrollRef,
  floatHeader = false,
}: {
  children: React.ReactNode;
  /** The header floats over the page, so the page shows through behind it as you scroll. */
  floatHeader?: boolean;
  /** Lets a screen scroll itself, e.g. back up to the top. */
  scrollRef?: React.Ref<ScrollViewInstance>;
  footer?: React.ReactNode;
  /** Stays put at the top while the rest scrolls. */
  header?: React.ReactNode;
  scroll?: boolean;
  pad?: boolean;
  /** The deeper sky behind the four tab screens. Pages you tap into stay light. */
  grid?: boolean;
}) {
  const keyboardOpen = useKeyboardOpen();
  const [headerH, setHeaderH] = useState(0);
  return (
    <SafeAreaView style={[s.screen, grid && { backgroundColor: colors.sky }]} edges={['top', 'left', 'right']}>
      {header && !floatHeader ? <View style={[s.screenPad, { paddingBottom: 8 }]}>{header}</View> : null}
      {scroll ? (
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={[pad && s.screenPad, { gap: space.md, paddingBottom: 32 }, floatHeader && { paddingTop: headerH }]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode={Platform.OS === 'ios' ? 'interactive' : 'on-drag'}
          automaticallyAdjustKeyboardInsets
        >
          {children}
        </ScrollView>
      ) : (
        <Pressable accessible={false} onPress={() => Keyboard.dismiss()} style={[{ flex: 1 }, pad && s.screenPad, { gap: space.md }]}>
          {children}
        </Pressable>
      )}
      {header && floatHeader ? (
        <View onLayout={(e) => setHeaderH(e.nativeEvent.layout.height)} style={{ position: 'absolute', left: 0, right: 0, top: 0 }} pointerEvents="box-none">
          {header}
        </View>
      ) : null}
      {footer && !keyboardOpen ? <View style={[s.footer, grid && { backgroundColor: colors.sky }]}>{footer}</View> : null}
    </SafeAreaView>
  );
}

export function Card({
  children,
  style,
  tone,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  tone?: string; // border colour
}) {
  return <View style={[s.card, tone ? { borderColor: tone } : null, style]}>{children}</View>;
}

export function Inset({ children, style, tone }: { children: React.ReactNode; style?: StyleProp<ViewStyle>; tone?: string }) {
  return <View style={[s.inset, tone ? { borderColor: tone } : null, style]}>{children}</View>;
}

export function Button({
  label,
  onPress,
  href,
  kind = 'primary',
  disabled,
  style,
}: {
  label: string;
  onPress?: () => void;
  href?: Href;
  kind?: 'primary' | 'secondary' | 'ghost' | 'go' | 'good' | 'bad';
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const router = useRouter();
  const press = () => {
    if (disabled) return;
    onPress?.();
    if (href) router.push(href);
  };
  const solid = kind === 'primary' || kind === 'go' || kind === 'good' || kind === 'bad';
  const look = kind === 'go' ? s.buttonGo : kind === 'good' ? s.buttonGood : kind === 'bad' ? s.buttonBad : kind === 'primary' ? s.buttonPrimary : kind === 'secondary' ? s.buttonSecondary : s.buttonGhost;
  const ink = kind === 'go' ? colors.tramInk : solid ? colors.onAccent : kind === 'secondary' ? colors.accent : colors.accent;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled }}
      onPress={press}
      style={({ pressed }) => [
        s.button,
        look,
        disabled && { opacity: 0.45 },
        pressed && solid && { borderBottomWidth: 1, marginTop: 3 },
        pressed && !solid && { opacity: 0.8 },
        style,
      ]}
    >
      <Text style={[s.buttonText, { color: ink }]}>
        {label}
      </Text>
    </Pressable>
  );
}

export function BackHeader({ crumb, onBack }: { crumb: string; onBack?: () => void }) {
  const router = useRouter();
  return (
    <View style={s.header}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Back"
        onPress={() => (onBack ? onBack() : router.canGoBack() ? router.back() : router.replace('/'))}
        style={s.iconBtn}
      >
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M15 18l-6-6 6-6" />
        </Svg>
      </Pressable>
      <Text style={[s.muted, { flex: 1, textAlign: 'center' }]} numberOfLines={1}>
        {crumb}
      </Text>
      <Pressable accessibilityRole="button" accessibilityLabel="Home" onPress={() => router.navigate('/')} style={[s.iconBtn, { alignItems: 'flex-end' }]}>
        <Svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke={colors.ink} strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
          <Path d="M4 11l8-7 8 7v9h-5v-6H9v6H4z" />
        </Svg>
      </Pressable>
    </View>
  );
}

export function Segmented<T extends string | number>({
  options,
  value,
  onChange,
  label,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <View accessibilityRole="radiogroup" accessibilityLabel={label} style={s.segmented}>
      {options.map((o) => {
        const on = o.value === value;
        return (
          <Pressable
            key={String(o.value)}
            accessibilityRole="radio"
            accessibilityState={{ selected: on }}
            onPress={() => onChange(o.value)}
            style={[s.segment, on && { backgroundColor: colors.accent }]}
          >
            <Text style={[s.segmentText, { color: on ? colors.onAccent : colors.muted }]}>{o.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export function Bar({ value, color = colors.accent, height = 6 }: { value: number; color?: string; height?: number }) {
  const pct = Math.max(0, Math.min(1, value)) * 100;
  return (
    <View style={{ height, borderRadius: height / 2, backgroundColor: colors.surfaceInset, flex: 1, overflow: 'hidden' }}>
      <View style={{ width: `${pct}%`, height, borderRadius: height / 2, backgroundColor: color }} />
    </View>
  );
}

export function Toggle({ value, onChange, label }: { value: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityLabel={label}
      accessibilityState={{ checked: value }}
      onPress={() => onChange(!value)}
      style={[s.toggle, { backgroundColor: value ? colors.accent : colors.bg, borderColor: value ? colors.accent : colors.borderStrong }]}
    >
      <View style={[s.knob, { left: value ? 23 : 3, backgroundColor: value ? colors.onAccent : colors.muted }]} />
    </Pressable>
  );
}

export function Chip({ label, onPress, color = colors.accent }: { label: string; onPress?: () => void; color?: string }) {
  return (
    <Pressable accessibilityRole={onPress ? 'button' : undefined} onPress={onPress} style={s.chip}>
      <Mono style={{ fontSize: 12, color }}>{label}</Mono>
    </Pressable>
  );
}

export function Bullets({ items, color = colors.ink }: { items: string[]; color?: string }) {
  return (
    <View style={{ gap: 8 }}>
      {items.map((t, i) => (
        <View key={i} style={{ flexDirection: 'row', gap: 10 }}>
          <Text style={[s.body, { color, fontSize: 14 }]}>•</Text>
          <Text style={[s.body, { flex: 1, fontSize: 14 }]}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

/** Body text that renders **bold** and `code` segments. */
export function Rich({ text, style }: { text: string; style?: StyleProp<TextStyle> }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <Text style={[s.body, style]}>
      {parts.map((p, i) =>
        p.startsWith('**') ? (
          <Text key={i} style={{ fontFamily: fonts.sansSemi }}>
            {p.slice(2, -2)}
          </Text>
        ) : p.startsWith('`') && p.endsWith('`') && p.length > 1 ? (
          <Text key={i} style={{ fontFamily: fonts.mono, fontSize: 13, color: colors.accent }}>
            {p.slice(1, -1)}
          </Text>
        ) : (
          p
        ),
      )}
    </Text>
  );
}

export const s = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  screenPad: { paddingHorizontal: space.screen, paddingTop: 8 },
  footer: { paddingHorizontal: space.screen, paddingTop: 10, paddingBottom: 16, backgroundColor: colors.bg },
  h1: { fontFamily: fonts.bold, fontSize: 28, lineHeight: 34, color: colors.ink },
  h2: { fontFamily: fonts.bold, fontSize: 19, lineHeight: 25, color: colors.ink },
  body: { fontFamily: fonts.sans, fontSize: 15, lineHeight: 22, color: colors.ink },
  muted: { fontFamily: fonts.sans, fontSize: 13, lineHeight: 19, color: colors.muted },
  mono: { fontFamily: fonts.mono, fontSize: 14, lineHeight: 21, color: colors.ink },
  kicker: { fontFamily: fonts.bold, fontSize: 14, color: colors.accent },
  label: { fontFamily: fonts.bold, fontSize: 15, color: colors.inkSoft },
  card: { backgroundColor: colors.surface, borderWidth: 0, borderBottomWidth: 3, borderColor: colors.ledge, borderRadius: radius.lg, padding: space.card, gap: 10 },
  inset: { backgroundColor: colors.surfaceInset, borderRadius: radius.md, padding: 12, gap: 6 },
  button: { minHeight: 54, borderRadius: radius.lg, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16 },
  buttonPrimary: { backgroundColor: colors.accent, borderBottomWidth: 4, borderColor: colors.accentDark },
  buttonGo: { backgroundColor: colors.tram, borderBottomWidth: 4, borderColor: colors.tramDark },
  buttonGood: { backgroundColor: colors.good, borderBottomWidth: 4, borderColor: colors.goodDark },
  buttonBad: { backgroundColor: colors.bad, borderBottomWidth: 4, borderColor: colors.badDark },
  buttonSecondary: { borderWidth: 2, borderBottomWidth: 4, borderColor: colors.border, minHeight: 50, backgroundColor: colors.surface },
  buttonGhost: { minHeight: 44 },
  buttonText: { fontFamily: fonts.bold, fontSize: 17 },
  header: { flexDirection: 'row', alignItems: 'center', height: 44 },
  iconBtn: { width: 44, height: 44, justifyContent: 'center' },
  segmented: { flexDirection: 'row', borderWidth: 2, borderColor: colors.border, borderRadius: radius.md, overflow: 'hidden', backgroundColor: colors.surface },
  segment: { flex: 1, minHeight: 36, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  segmentText: { fontFamily: fonts.sansMedium, fontSize: 13 },
  toggle: { width: 50, height: 30, borderRadius: 15, borderWidth: 1 },
  knob: { position: 'absolute', top: 3, width: 22, height: 22, borderRadius: 11 },
  chip: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: radius.md, borderWidth: 2, borderColor: colors.border, backgroundColor: colors.surface },
});
