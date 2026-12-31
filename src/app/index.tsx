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
import * as Haptics from 'expo-haptics';
import { LinearGradient } from 'expo-linear-gradient';
import { COLORS } from '../theme/colors';
import { KuromiMascot } from '../components/KuromiMascot';
import { AppData, DEFAULT_APP_DATA, loadAppData } from '../logic/storage';
import { Difficulty, MathOperator } from '../logic/mathGenerator';
import { IslamTopic } from '../data/islamQuestions';

type SubjectTab = 'math' | 'islam';

const OPERATORS: {
  value: MathOperator;
  symbol: string;
  label: string;
  bg: string;
  border: string;
  text: string;
  activeBg: string;
}[] = [
  {
    value: '+',
    symbol: '+',
    label: 'Tambah',
    bg: '#F3E8FF',
    border: '#D8B4FE',
    text: '#581C87',
    activeBg: '#581C87',
  },
  {
    value: '-',
    symbol: '−',
    label: 'Kurang',
    bg: '#FCE7F3',
    border: '#F9A8D4',
    text: '#BE185D',
    activeBg: '#EC4899',
  },
  {
    value: '×',
    symbol: '×',
    label: 'Kali',
    bg: '#FAE8FF',
    border: '#F0ABFC',
    text: '#86198F',
    activeBg: '#C026D3',
  },
  {
    value: '÷',
    symbol: '÷',
    label: 'Bagi',
    bg: '#EDE9FE',
    border: '#C4B5FD',
    text: '#5B21B6',
    activeBg: '#7C3AED',
  },
];

const DIFFICULTIES: {
  value: Difficulty;
  label: string;
  desc: string;
  emoji: string;
}[] = [
  { value: 'mudah', label: 'Mudah', desc: '5–6 thn', emoji: '🎀' },
  { value: 'sedang', label: 'Sedang', desc: '7–8 thn', emoji: '🌙' },
  { value: 'sulit', label: 'Sulit', desc: '9–10 thn', emoji: '👑' },
];

const ISLAM_TOPICS: {
  value: IslamTopic;
  label: string;
  desc: string;
  emoji: string;
}[] = [
  { value: 'rukun-islam', label: 'Rukun Islam', desc: 'Syahadat s/d Haji', emoji: '🕌' },
  { value: 'rukun-iman', label: 'Rukun Iman', desc: 'Allah, Kitab & Rasul', emoji: '✨' },
  { value: 'malaikat', label: 'Malaikat & Tugasnya', desc: '10 Malaikat Allah', emoji: '🌙' },
  { value: 'doa-harian', label: 'Doa Harian', desc: 'Doa sehari-hari', emoji: '🤲' },
  { value: 'kisah-nabi', label: 'Kisah 25 Nabi', desc: 'Mukjizat & teladan', emoji: '⛵' },
  { value: 'surat-pendek', label: 'Hafalan Surat Pendek', desc: 'Tebak bacaan surat', emoji: '🎧' },
  { value: 'campuran', label: 'Campuran Semua', desc: 'Semua Topik Islami', emoji: '📖' },
];

export default function HomeScreen() {
  const [data, setData] = useState<AppData>(DEFAULT_APP_DATA);
  const [tab, setTab] = useState<SubjectTab>('math');
  const [operator, setOperator] = useState<MathOperator>('+');
  const [difficulty, setDifficulty] = useState<Difficulty>('mudah');
  const [islamTopic, setIslamTopic] = useState<IslamTopic>('rukun-islam');

  useFocusEffect(
    useCallback(() => {
      loadAppData().then(setData);
    }, [])
  );

  const tapFeedback = () => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const startGame = () => {
    tapFeedback();
    if (tab === 'math') {
      router.push({
        pathname: '/game',
        params: { subject: 'math', operator, difficulty },
      });
    } else {
      router.push({
        pathname: '/game',
        params: { subject: 'islam', topic: islamTopic },
      });
    }
  };

  return (
    <LinearGradient
      colors={[COLORS.bg, COLORS.bgPink, COLORS.bgViolet]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradientBg}
    >
      <SafeAreaView style={styles.safe}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Kontainer Utama Kartu Putih */}
          <View style={styles.mainCard}>
            {/* Pita Dekorasi Atas */}
            <LinearGradient
              colors={['#1F1B24', '#581C87', '#EC4899']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.topRibbon}
            />

            <View style={styles.cardBody}>
              {/* Header: Bintang, Album Stiker, Pengaturan */}
              <View style={styles.topBar}>
                <View style={styles.starBadge}>
                  <Text style={styles.starEmoji}>⭐</Text>
                  <Text style={styles.starText}>{data.stars}</Text>
                </View>

                <View style={styles.topActions}>
                  <Pressable
                    style={({ pressed }) => [
                      styles.albumBtn,
                      pressed && styles.pressed3d,
                    ]}
                    onPress={() => {
                      tapFeedback();
                      router.push('/stickers');
                    }}
                  >
                    <Text style={styles.albumBtnEmoji}>🎀</Text>
                    <Text style={styles.albumBtnText}>Album Stiker</Text>
                  </Pressable>

                  <Pressable
                    style={({ pressed }) => [
                      styles.settingsBtn,
                      pressed && styles.pressed3d,
                    ]}
                    onPress={() => {
                      tapFeedback();
                      router.push('/settings');
                    }}
                    accessibilityLabel="Pengaturan"
                  >
                    <Text style={styles.settingsBtnText}>⚙️</Text>
                  </Pressable>
                </View>
              </View>

              {/* Banner Maskot Kuromi + Judul */}
              <View style={styles.heroBanner}>
                <KuromiMascot mood="idle" size={94} />
                <View style={styles.heroTextCol}>
                  <View style={styles.speechPill}>
                    <Text style={styles.speechText}>
                      {tab === 'math'
                        ? '"Ayo belajar sambil main bareng aku! 💜"'
                        : '"Assalamualaikum! Yuk belajar Agama Islam! 🌙"'}
                    </Text>
                  </View>
                  <Text style={styles.title}>
                    Belajar Bareng{' '}
                    <Text style={styles.titleAccent}>Kuromi</Text>
                  </Text>
                  <Text style={styles.subtitle}>
                    Matematika & Agama Islam untuk Anak Hebat!
                  </Text>
                </View>
              </View>

              {/* Tab Pemilih Mata Pelajaran */}
              <View style={styles.tabRow}>
                <Pressable
                  style={({ pressed }) => [
                    styles.tabBtn,
                    tab === 'math' ? styles.tabBtnMathActive : styles.tabBtnInactive,
                    pressed && styles.pressed3d,
                  ]}
                  onPress={() => {
                    tapFeedback();
                    setTab('math');
                  }}
                >
                  <Text
                    style={[
                      styles.tabText,
                      tab === 'math' && styles.tabTextActive,
                    ]}
                  >
                    🔢 Matematika
                  </Text>
                </Pressable>

                <Pressable
                  style={({ pressed }) => [
                    styles.tabBtn,
                    tab === 'islam' ? styles.tabBtnIslamActive : styles.tabBtnInactive,
                    pressed && styles.pressed3d,
                  ]}
                  onPress={() => {
                    tapFeedback();
                    setTab('islam');
                  }}
                >
                  <Text
                    style={[
                      styles.tabText,
                      tab === 'islam' && styles.tabTextActive,
                    ]}
                  >
                    🕌 Agama Islam
                  </Text>
                </Pressable>
              </View>

              {/* Panel Pilihan Materi */}
              {tab === 'math' ? (
                <View style={styles.panel}>
                  <Text style={styles.sectionLabel}>
                    ✨ 1. PILIH OPERASI HITUNG
                  </Text>
                  <View style={styles.grid2}>
                    {OPERATORS.map((op) => {
                      const isSelected = operator === op.value;
                      return (
                        <Pressable
                          key={op.value}
                          style={({ pressed }) => [
                            styles.opBtn,
                            {
                              backgroundColor: isSelected ? op.activeBg : op.bg,
                              borderColor: isSelected ? COLORS.charcoal : op.border,
                            },
                            pressed && styles.pressed3d,
                          ]}
                          onPress={() => {
                            tapFeedback();
                            setOperator(op.value);
                          }}
                        >
                          <Text
                            style={[
                              styles.opSymbol,
                              { color: isSelected ? '#FFFFFF' : op.text },
                            ]}
                          >
                            {op.symbol}
                          </Text>
                          <Text
                            style={[
                              styles.opLabel,
                              { color: isSelected ? '#FFFFFF' : op.text },
                            ]}
                          >
                            {op.label}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  <Text style={[styles.sectionLabel, { marginTop: 6 }]}>
                    🌙 2. PILIH TINGKAT KESULITAN
                  </Text>
                  <View style={styles.row3}>
                    {DIFFICULTIES.map((diff) => {
                      const isSelected = difficulty === diff.value;
                      return (
                        <Pressable
                          key={diff.value}
                          style={({ pressed }) => [
                            styles.diffBtn,
                            isSelected ? styles.diffBtnActive : styles.diffBtnInactive,
                            pressed && styles.pressed3d,
                          ]}
                          onPress={() => {
                            tapFeedback();
                            setDifficulty(diff.value);
                          }}
                        >
                          <Text style={styles.diffEmoji}>{diff.emoji}</Text>
                          <Text
                            style={[
                              styles.diffLabel,
                              isSelected && styles.diffLabelActive,
                            ]}
                          >
                            {diff.label}
                          </Text>
                          <Text
                            style={[
                              styles.diffDesc,
                              isSelected && styles.diffDescActive,
                            ]}
                          >
                            {diff.desc}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  <Pressable
                    style={({ pressed }) => [
                      styles.startBtnWrapper,
                      pressed && styles.pressed3d,
                    ]}
                    onPress={startGame}
                  >
                    <LinearGradient
                      colors={['#581C87', '#9333EA', '#EC4899']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.startBtnGradient}
                    >
                      <Text style={styles.startBtnText}>Mulai Main!  🎀</Text>
                    </LinearGradient>
                  </Pressable>
                </View>
              ) : (
                <View style={styles.panel}>
                  <Text style={styles.sectionLabel}>
                    🕌 PILIH TOPIK KUIS AGAMA ISLAM
                  </Text>
                  <View style={styles.grid2}>
                    {ISLAM_TOPICS.map((t) => {
                      const isSelected = islamTopic === t.value;
                      return (
                        <Pressable
                          key={t.value}
                          style={({ pressed }) => [
                            styles.topicBtn,
                            isSelected
                              ? styles.topicBtnActive
                              : styles.topicBtnInactive,
                            pressed && styles.pressed3d,
                          ]}
                          onPress={() => {
                            tapFeedback();
                            setIslamTopic(t.value);
                          }}
                        >
                          <Text style={styles.topicEmoji}>{t.emoji}</Text>
                          <View style={styles.topicTextCol}>
                            <Text
                              style={[
                                styles.topicTitle,
                                isSelected && styles.topicTitleActive,
                              ]}
                            >
                              {t.label}
                            </Text>
                            <Text
                              style={[
                                styles.topicDesc,
                                isSelected && styles.topicDescActive,
                              ]}
                            >
                              {t.desc}
                            </Text>
                          </View>
                        </Pressable>
                      );
                    })}
                  </View>

                  <View style={styles.infoBanner}>
                    <Text style={styles.infoBannerText}>
                      💡 10 soal acak pilihan ganda + kartu hikmah di setiap jawaban benar!
                    </Text>
                  </View>

                  <Pressable
                    style={({ pressed }) => [
                      styles.startBtnWrapper,
                      pressed && styles.pressed3d,
                    ]}
                    onPress={startGame}
                  >
                    <LinearGradient
                      colors={['#581C87', '#C026D3', '#EC4899']}
                      start={{ x: 0, y: 0 }}
                      end={{ x: 1, y: 0 }}
                      style={styles.startBtnGradient}
                    >
                      <Text style={styles.startBtnText}>Mulai Kuis!  🌙</Text>
                    </LinearGradient>
                  </Pressable>
                </View>
              )}
            </View>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradientBg: {
    flex: 1,
  },
  safe: {
    flex: 1,
  },
  scroll: {
    padding: 14,
    paddingTop: Platform.OS === 'android' ? 38 : 16,
    paddingBottom: 24,
    maxWidth: 520,
    width: '100%',
    alignSelf: 'center',
  },
  mainCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.96)',
    borderRadius: 34,
    borderWidth: 4,
    borderColor: COLORS.border,
    overflow: 'hidden',
    shadowColor: '#581C87',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.14,
    shadowRadius: 20,
    elevation: 8,
  },
  topRibbon: {
    height: 12,
    width: '100%',
  },
  cardBody: {
    padding: 16,
    gap: 14,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  starBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.surfacePurple,
    borderColor: COLORS.borderStrong,
    borderWidth: 2,
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 7,
  },
  starEmoji: {
    fontSize: 20,
  },
  starText: {
    fontSize: 19,
    fontWeight: '800',
    color: COLORS.primary,
  },
  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  albumBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: COLORS.accentLight,
    borderColor: COLORS.accentSoft,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderRadius: 16,
    paddingHorizontal: 12,
    minHeight: 50,
  },
  albumBtnEmoji: {
    fontSize: 18,
  },
  albumBtnText: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.accent,
  },
  settingsBtn: {
    width: 50,
    height: 50,
    backgroundColor: COLORS.charcoal,
    borderColor: COLORS.primary,
    borderWidth: 2,
    borderBottomWidth: 4,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  settingsBtnText: {
    fontSize: 22,
  },
  heroBanner: {
    backgroundColor: '#FAF5FF',
    borderColor: COLORS.border,
    borderWidth: 2,
    borderRadius: 24,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  heroTextCol: {
    flex: 1,
    alignItems: 'flex-start',
  },
  speechPill: {
    backgroundColor: '#FFFFFF',
    borderColor: COLORS.accentSoft,
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 10,
    paddingVertical: 4,
    marginBottom: 6,
  },
  speechText: {
    fontSize: 11,
    fontWeight: '800',
    color: COLORS.primary,
  },
  title: {
    fontSize: 22,
    fontWeight: '900',
    color: COLORS.charcoal,
    lineHeight: 26,
  },
  titleAccent: {
    color: COLORS.accent,
  },
  subtitle: {
    fontSize: 12,
    fontWeight: '700',
    color: 'rgba(88, 28, 135, 0.8)',
    marginTop: 2,
  },
  tabRow: {
    flexDirection: 'row',
    backgroundColor: 'rgba(243, 232, 255, 0.85)',
    borderRadius: 18,
    borderWidth: 2,
    borderColor: COLORS.border,
    padding: 6,
    gap: 8,
  },
  tabBtn: {
    flex: 1,
    minHeight: 48,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 10,
  },
  tabBtnMathActive: {
    backgroundColor: COLORS.primary,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.charcoal,
  },
  tabBtnIslamActive: {
    backgroundColor: COLORS.accent,
    borderBottomWidth: 4,
    borderBottomColor: COLORS.charcoal,
  },
  tabBtnInactive: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: COLORS.border,
  },
  tabText: {
    fontSize: 15,
    fontWeight: '800',
    color: COLORS.primary,
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  panel: {
    gap: 10,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '800',
    color: COLORS.primary,
    letterSpacing: 0.6,
    marginLeft: 2,
  },
  grid2: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 10,
  },
  opBtn: {
    width: '48%',
    minHeight: 54,
    borderRadius: 18,
    borderWidth: 2,
    borderBottomWidth: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  opSymbol: {
    fontSize: 22,
    fontWeight: '900',
  },
  opLabel: {
    fontSize: 17,
    fontWeight: '800',
  },
  row3: {
    flexDirection: 'row',
    gap: 10,
  },
  diffBtn: {
    flex: 1,
    minHeight: 74,
    borderRadius: 18,
    borderWidth: 2,
    borderBottomWidth: 4,
    paddingVertical: 10,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  diffBtnActive: {
    backgroundColor: COLORS.charcoal,
    borderColor: COLORS.primary,
  },
  diffBtnInactive: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.border,
  },
  diffEmoji: {
    fontSize: 18,
    marginBottom: 2,
  },
  diffLabel: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
  },
  diffLabelActive: {
    color: '#FBCFE8',
  },
  diffDesc: {
    fontSize: 11,
    fontWeight: '700',
    color: '#A855F7',
    marginTop: 1,
  },
  diffDescActive: {
    color: '#E9D5FF',
  },
  topicBtn: {
    width: '48%',
    minHeight: 68,
    borderRadius: 18,
    borderWidth: 2,
    borderBottomWidth: 4,
    padding: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  topicBtnActive: {
    backgroundColor: COLORS.charcoal,
    borderColor: COLORS.accent,
  },
  topicBtnInactive: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.border,
  },
  topicEmoji: {
    fontSize: 24,
  },
  topicTextCol: {
    flex: 1,
  },
  topicTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: COLORS.primary,
  },
  topicTitleActive: {
    color: '#F9A8D4',
  },
  topicDesc: {
    fontSize: 11,
    fontWeight: '600',
    color: 'rgba(147, 51, 234, 0.85)',
    marginTop: 1,
  },
  topicDescActive: {
    color: '#E9D5FF',
  },
  infoBanner: {
    backgroundColor: COLORS.surfaceAlt,
    borderColor: COLORS.border,
    borderWidth: 2,
    borderRadius: 16,
    padding: 10,
  },
  infoBannerText: {
    fontSize: 12,
    fontWeight: '700',
    color: COLORS.primary,
    textAlign: 'center',
  },
  startBtnWrapper: {
    marginTop: 4,
    borderRadius: 24,
    borderBottomWidth: 6,
    borderBottomColor: COLORS.charcoal,
    overflow: 'hidden',
    shadowColor: '#581C87',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  startBtnGradient: {
    paddingVertical: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
  startBtnText: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: '900',
  },
  pressed3d: {
    transform: [{ translateY: 3 }, { scale: 0.98 }],
  },
});
