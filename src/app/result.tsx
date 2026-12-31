import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import { COLORS } from '../theme/colors';
import { KuromiMascot } from '../components/KuromiMascot';
import { STICKERS } from '../data/stickers';
import { loadAppData } from '../logic/storage';
import { useGameSounds } from '../hooks/useGameSounds';

export default function ResultScreen() {
  const params = useLocalSearchParams<{
    subject?: string;
    earnedStars?: string;
    newStickerId?: string;
  }>();

  const earnedStars = params.earnedStars || '10';
  const newSticker = STICKERS.find((s) => s.id === params.newStickerId);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [loaded, setLoaded] = useState(false);
  const hasPlayedRef = useRef(false);
  const { playWin } = useGameSounds(soundEnabled);

  useEffect(() => {
    loadAppData().then((data) => {
      setSoundEnabled(data.settings.soundEnabled);
      setLoaded(true);
    });
  }, []);

  useEffect(() => {
    if (loaded && soundEnabled && !hasPlayedRef.current) {
      hasPlayedRef.current = true;
      playWin();
    }
  }, [loaded, soundEnabled, playWin]);

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.title}>Yey! Selesai! 🎉</Text>

        <KuromiMascot
          mood="celebrate"
          size={130}
          message="Keren banget! Kamu berhasil menyelesaikan semua soal! 💜"
        />

        <View style={styles.rewardCard}>
          <Text style={styles.starsEarned}>+{earnedStars} Bintang ⭐</Text>

          {newSticker ? (
            <View style={styles.stickerBox}>
              <Text style={styles.stickerLabel}>🎁 Stiker Baru Terbuka!</Text>
              <Text style={styles.stickerEmoji}>{newSticker.emoji}</Text>
              <Text style={styles.stickerName}>{newSticker.name}</Text>
            </View>
          ) : (
            <View style={styles.stickerBox}>
              <Text style={styles.stickerLabel}>
                👑 Semua 20 stiker sudah terkumpul! Hebat!
              </Text>
            </View>
          )}
        </View>

        <Pressable
          style={styles.primaryBtn}
          onPress={() => router.replace('/stickers')}
        >
          <Text style={styles.primaryBtnText}>Lihat Album Stiker 🎀</Text>
        </Pressable>

        <Pressable
          style={styles.secondaryBtn}
          onPress={() => router.replace('/')}
        >
          <Text style={styles.secondaryBtnText}>Kembali ke Beranda 🏠</Text>
        </Pressable>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
    alignItems: 'center',
    maxWidth: 460,
    width: '100%',
    alignSelf: 'center',
  },
  title: {
    fontSize: 30,
    fontWeight: '900',
    color: COLORS.primaryDark,
    marginBottom: 8,
  },
  rewardCard: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 2,
    borderRadius: 24,
    padding: 20,
    alignItems: 'center',
    marginVertical: 16,
  },
  starsEarned: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.gold,
    marginBottom: 14,
  },
  stickerBox: {
    width: '100%',
    backgroundColor: COLORS.accentLight,
    borderRadius: 18,
    padding: 16,
    alignItems: 'center',
  },
  stickerLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primaryDark,
    marginBottom: 6,
    textAlign: 'center',
  },
  stickerEmoji: { fontSize: 52, marginVertical: 4 },
  stickerName: { fontSize: 18, fontWeight: '800', color: COLORS.charcoal },
  primaryBtn: {
    width: '100%',
    backgroundColor: COLORS.accent,
    borderRadius: 18,
    paddingVertical: 16,
    alignItems: 'center',
    marginBottom: 10,
  },
  primaryBtnText: { color: '#FFFFFF', fontSize: 17, fontWeight: '900' },
  secondaryBtn: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderColor: COLORS.primary,
    borderWidth: 2,
    borderRadius: 18,
    paddingVertical: 14,
    alignItems: 'center',
  },
  secondaryBtnText: { color: COLORS.primary, fontSize: 16, fontWeight: '800' },
});
