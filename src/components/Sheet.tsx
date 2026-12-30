// A sheet that slides up from the bottom, for changing one setting. Tap outside or Done to close.
import React from 'react';
import { Modal, Pressable, ScrollView, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, fonts, radius } from '../theme/tokens.ts';

export function Sheet({ visible, title, text, onClose, children }: { visible: boolean; title: string; text?: string; onClose: () => void; children: React.ReactNode }) {
  const insets = useSafeAreaInsets();
  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <View style={{ flex: 1, justifyContent: 'flex-end' }}>
        <Pressable accessibilityRole="button" accessibilityLabel="Close" onPress={onClose} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(30,36,48,0.35)' }} />
        <View style={{ maxHeight: '85%', backgroundColor: colors.surface, borderTopLeftRadius: 22, borderTopRightRadius: 22, paddingTop: 10, paddingBottom: Math.max(insets.bottom, 16) + 8 }}>
          <View style={{ alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: colors.border, marginBottom: 10 }} />
          <ScrollView contentContainerStyle={{ paddingHorizontal: 20, gap: 10 }} keyboardShouldPersistTaps="handled">
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text accessibilityRole="header" style={{ flex: 1, fontFamily: fonts.bold, fontSize: 22, color: colors.ink }}>
                {title}
              </Text>
              <Pressable accessibilityRole="button" onPress={onClose} hitSlop={10} style={{ minHeight: 40, justifyContent: 'center' }}>
                <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: colors.accent }}>Done</Text>
              </Pressable>
            </View>
            {text ? <Text style={{ fontFamily: fonts.sans, fontSize: 15, lineHeight: 21, color: colors.muted }}>{text}</Text> : null}
            {children}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

/** One choice in a sheet: a radio row. */
export function Option({ label, detail, on, onPress }: { label: string; detail?: string; on: boolean; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ selected: on }}
      onPress={onPress}
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
        minHeight: 56,
        paddingHorizontal: 14,
        borderRadius: radius.lg,
        borderWidth: 2,
        borderBottomWidth: on ? 2 : 4,
        borderColor: on ? colors.accent : colors.border,
        backgroundColor: on ? colors.accentTint : colors.surface,
      }}
    >
      <View style={{ width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: colors.accent, alignItems: 'center', justifyContent: 'center' }}>
        {on ? <View style={{ width: 12, height: 12, borderRadius: 6, backgroundColor: colors.accent }} /> : null}
      </View>
      <Text style={{ fontFamily: fonts.bold, fontSize: 17, color: colors.ink }}>{label}</Text>
      {detail ? <Text style={{ flex: 1, fontFamily: fonts.sans, fontSize: 15, color: colors.muted }}>{detail}</Text> : null}
    </Pressable>
  );
}

/** A row in a settings list: title, optional line under it, the current value, and a chevron. */
export function SettingRow({ title, sub, value, onPress, first, danger }: { title: string; sub?: string; value?: string; onPress: () => void; first?: boolean; danger?: boolean }) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={value ? `${title}: ${value}` : title}
      onPress={onPress}
      style={({ pressed }) => ({
        flexDirection: 'row',
        alignItems: 'center',
        gap: 10,
        minHeight: 58,
        paddingHorizontal: 16,
        paddingVertical: 8,
        borderTopWidth: first ? 0 : 1,
        borderTopColor: colors.surfaceInset,
        backgroundColor: pressed ? colors.accentTint : 'transparent',
      })}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: danger ? colors.badInk : colors.ink }}>{title}</Text>
        {sub ? <Text style={{ fontFamily: fonts.sans, fontSize: 13, lineHeight: 18, color: colors.muted }}>{sub}</Text> : null}
      </View>
      {value ? <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.accent }}>{value}</Text> : null}
      <Text style={{ fontFamily: fonts.bold, fontSize: 18, color: colors.faint }}>›</Text>
    </Pressable>
  );
}
