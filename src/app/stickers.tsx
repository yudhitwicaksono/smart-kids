import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Platform,
  SafeAreaView,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { COLORS } from '../theme/colors';
import { STICKERS } from '../data/stickers';
import { AppData, DEFAULT_APP_DATA, loadAppData } from '../logic/storage';

export default function StickersScreen() {
  const [data, setData] = useState<AppData>(DEFAULT_APP_DATA);

  useFocusEffect(
    useCallback(() => {
      loadAppData().then(setData);
    }, [])
  );

  const unlockedCount = data.unlockedStickers.length;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backText}>⬅️ Kembali</Text>
          </Pressable>
          <Text style={styles.countBadge}>
            🎀 {unlockedCount} / {STICKERS.length}
          </Text>
        </View>

        <Text style={styles.title}>Album Stiker Kuromi</Text>
        <Text style={styles.subtitle}>
          Selesaikan 1 sesi permainan untuk membuka 1 stiker baru!
        </Text>

        <View style={styles.grid}>
          {STICKERS.map((sticker) => {
            const isUnlocked = data.unlockedStickers.includes(sticker.id);
            return (
              <View
                key={sticker.id}
                style={[
                  styles.stickerCard,
                  !isUnlocked && styles.stickerCardLocked,
                ]}
              >
                <Text style={styles.emoji}>{isUnlocked ? sticker.emoji : '❓'}</Text>
                <Text
                  style={[
                    styles.name,
                    !isUnlocked && { color: COLORS.textMuted },
                  ]}
                  numberOfLines={2}
                >
                  {isUnlocked ? sticker.name : 'Terkunci'}
                </Text>
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  scroll: {
    padding: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 20,
    maxWidth: 500,
    width: '100%',
    alignSelf: 'center',
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  backBtn: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 8,
  },
  backText: { fontSize: 14, fontWeight: '800', color: COLORS.charcoal },
  countBadge: {
    backgroundColor: COLORS.accentLight,
    borderColor: COLORS.accent,
    borderWidth: 2,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 6,
    fontSize: 15,
    fontWeight: '900',
    color: COLORS.primaryDark,
  },
  title: {
    fontSize: 26,
    fontWeight: '900',
    color: COLORS.charcoal,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.textMuted,
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 18,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'space-between',
  },
  stickerCard: {
    width: '31%',
    backgroundColor: COLORS.surface,
    borderColor: COLORS.primary,
    borderWidth: 2,
    borderRadius: 18,
    paddingVertical: 14,
    paddingHorizontal: 8,
    alignItems: 'center',
  },
  stickerCardLocked: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.border,
    opacity: 0.75,
  },
  emoji: { fontSize: 36, marginBottom: 6 },
  name: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.charcoal,
    textAlign: 'center',
  },
});
