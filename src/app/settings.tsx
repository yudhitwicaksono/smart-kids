import React, { useCallback, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Platform,
  SafeAreaView,
  Alert,
} from 'react-native';
import { router, useFocusEffect } from 'expo-router';
import { COLORS } from '../theme/colors';
import {
  AppData,
  DEFAULT_APP_DATA,
  InputMode,
  loadAppData,
  resetAppData,
  saveAppData,
} from '../logic/storage';

export default function SettingsScreen() {
  const [data, setData] = useState<AppData>(DEFAULT_APP_DATA);
  const [confirmReset, setConfirmReset] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadAppData().then(setData);
    }, [])
  );

  const changeInputMode = async (mode: InputMode) => {
    const updated: AppData = {
      ...data,
      settings: { ...data.settings, inputMode: mode },
    };
    setData(updated);
    await saveAppData(updated);
  };

  const toggleSound = async () => {
    const updated: AppData = {
      ...data,
      settings: { ...data.settings, soundEnabled: !data.settings.soundEnabled },
    };
    setData(updated);
    await saveAppData(updated);
  };

  const handleReset = async () => {
    if (Platform.OS === 'web') {
      if (!confirmReset) {
        setConfirmReset(true);
        return;
      }
      const fresh = await resetAppData();
      setData(fresh);
      setConfirmReset(false);
      return;
    }

    Alert.alert(
      'Reset Semua Progres?',
      'Bintang, stiker, dan statistik belajar akan kembali ke 0.',
      [
        { text: 'Batal', style: 'cancel' },
        {
          text: 'Ya, Reset',
          style: 'destructive',
          onPress: async () => {
            const fresh = await resetAppData();
            setData(fresh);
          },
        },
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.topBar}>
          <Pressable style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backText}>⬅️ Kembali</Text>
          </Pressable>
        </View>

        <Text style={styles.title}>⚙️ Pengaturan & Statistik</Text>

        {/* Efek Suara */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🔊 Efek Suara</Text>
          <Pressable
            style={[styles.modeBtn, data.settings.soundEnabled && styles.modeBtnActive]}
            onPress={toggleSound}
          >
            <Text style={[styles.modeText, data.settings.soundEnabled && styles.modeTextActive]}>
              {data.settings.soundEnabled ? '🔊 Suara Aktif' : '🔇 Suara Dimatikan'}
            </Text>
          </Pressable>
        </View>

        {/* Mode Input Matematika */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Mode Jawaban Matematika</Text>
          <Text style={styles.helperText}>
            Pilihan Ganda cocok untuk usia 5–7 tahun. Numpad cocok untuk usia 8–10 tahun.
          </Text>
          <View style={styles.row}>
            <Pressable
              style={[
                styles.modeBtn,
                data.settings.inputMode === 'multiple-choice' && styles.modeBtnActive,
              ]}
              onPress={() => changeInputMode('multiple-choice')}
            >
              <Text
                style={[
                  styles.modeText,
                  data.settings.inputMode === 'multiple-choice' && styles.modeTextActive,
                ]}
              >
                🔘 Pilihan Ganda
              </Text>
            </Pressable>
            <Pressable
              style={[
                styles.modeBtn,
                data.settings.inputMode === 'numpad' && styles.modeBtnActive,
              ]}
              onPress={() => changeInputMode('numpad')}
            >
              <Text
                style={[
                  styles.modeText,
                  data.settings.inputMode === 'numpad' && styles.modeTextActive,
                ]}
              >
                🔢 Numpad
              </Text>
            </Pressable>
          </View>
        </View>

        {/* Statistik Belajar Terpisah */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>📊 Statistik Belajar Anak</Text>

          <View style={styles.statRow}>
            <View style={styles.statBox}>
              <Text style={styles.statTitle}>🔢 Matematika</Text>
              <Text style={styles.statNum}>{data.stats.math.sessions} Sesi</Text>
              <Text style={styles.statSub}>{data.stats.math.correct} Soal Benar</Text>
            </View>
            <View style={styles.statBox}>
              <Text style={styles.statTitle}>🕌 Agama Islam</Text>
              <Text style={styles.statNum}>{data.stats.islam.sessions} Sesi</Text>
              <Text style={styles.statSub}>{data.stats.islam.correct} Soal Benar</Text>
            </View>
          </View>
        </View>

        {/* Reset Progres */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Zona Orang Tua</Text>
          <Pressable style={styles.resetBtn} onPress={handleReset}>
            <Text style={styles.resetBtnText}>
              {confirmReset
                ? 'Klik Sekali Lagi untuk Konfirmasi Reset ⚠️'
                : '🗑️ Reset Semua Progres'}
            </Text>
          </Pressable>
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
    marginBottom: 12,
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
  title: {
    fontSize: 24,
    fontWeight: '900',
    color: COLORS.charcoal,
    marginBottom: 16,
  },
  card: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 2,
    borderRadius: 20,
    padding: 16,
    marginBottom: 14,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.charcoal,
    marginBottom: 6,
  },
  helperText: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: 12,
    lineHeight: 18,
  },
  row: { flexDirection: 'row', gap: 10 },
  modeBtn: {
    flex: 1,
    backgroundColor: COLORS.bg,
    borderColor: COLORS.border,
    borderWidth: 2,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  modeBtnActive: {
    backgroundColor: COLORS.primary,
    borderColor: COLORS.primary,
  },
  modeText: { fontSize: 14, fontWeight: '800', color: COLORS.charcoal },
  modeTextActive: { color: '#FFFFFF' },
  statRow: { flexDirection: 'row', gap: 10, marginTop: 6 },
  statBox: {
    flex: 1,
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: 16,
    padding: 14,
    alignItems: 'center',
  },
  statTitle: { fontSize: 14, fontWeight: '800', color: COLORS.primaryDark },
  statNum: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.charcoal,
    marginVertical: 4,
  },
  statSub: { fontSize: 12, fontWeight: '700', color: COLORS.textMuted },
  resetBtn: {
    marginTop: 6,
    backgroundColor: COLORS.errorBg,
    borderColor: COLORS.error,
    borderWidth: 2,
    borderRadius: 14,
    paddingVertical: 12,
    alignItems: 'center',
  },
  resetBtnText: { fontSize: 14, fontWeight: '800', color: COLORS.error },
});
