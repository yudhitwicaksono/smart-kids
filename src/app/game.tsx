import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Pressable,
  ScrollView,
  StyleSheet,
  Platform,
  SafeAreaView,
} from 'react-native';
import { router, useLocalSearchParams } from 'expo-router';
import * as Haptics from 'expo-haptics';
import { COLORS } from '../theme/colors';
import { KuromiMascot, MascotMood } from '../components/KuromiMascot';
import {
  Difficulty,
  generateMathQuestion,
  MathOperator,
  MathQuestion,
} from '../logic/mathGenerator';
import {
  getIslamSessionQuestions,
  IslamQuestion,
  IslamTopic,
} from '../data/islamQuestions';
import { InputMode, loadAppData, saveAppData } from '../logic/storage';
import { STICKERS } from '../data/stickers';
import { useGameSounds } from '../hooks/useGameSounds';
import { SurahAudioPlayer } from '../components/SurahAudioPlayer';

const TOTAL_QUESTIONS = 10;

function pickRandomSticker(unlockedStickers: string[]) {
  const locked = STICKERS.filter((s) => !unlockedStickers.includes(s.id));
  if (locked.length === 0) return null;
  return locked[Math.floor(Math.random() * locked.length)];
}

export default function GameScreen() {
  const params = useLocalSearchParams<{
    subject?: string;
    operator?: string;
    difficulty?: string;
    topic?: string;
  }>();

  const subject = params.subject === 'islam' ? 'islam' : 'math';
  const operator = (params.operator as MathOperator) || '+';
  const difficulty = (params.difficulty as Difficulty) || 'mudah';
  const topic = (params.topic as IslamTopic) || 'rukun-islam';

  const [inputMode, setInputMode] = useState<InputMode>('multiple-choice');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const { playCorrect, playWrong } = useGameSounds(soundEnabled);
  const [mathQuestions] = useState<MathQuestion[]>(() =>
    subject === 'math'
      ? Array.from({ length: TOTAL_QUESTIONS }, () =>
          generateMathQuestion(operator, difficulty)
        )
      : []
  );
  const [islamQuestions] = useState<IslamQuestion[]>(() =>
    subject === 'islam' ? getIslamSessionQuestions(topic, TOTAL_QUESTIONS) : []
  );
  const [currentIndex, setCurrentIndex] = useState(0);

  const [wrongAttempts, setWrongAttempts] = useState(0);
  const [wrongOptions, setWrongOptions] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [numpadValue, setNumpadValue] = useState('');
  const [mood, setMood] = useState<MascotMood>('idle');
  const [message, setMessage] = useState('Ayo pilih jawaban yang tepat! 💜');

  useEffect(() => {
    loadAppData().then((data) => {
      setInputMode(data.settings.inputMode);
      setSoundEnabled(data.settings.soundEnabled);
    });
  }, []);

  const totalCount =
    subject === 'math' ? mathQuestions.length : islamQuestions.length;
  const currentMath = subject === 'math' ? mathQuestions[currentIndex] : null;
  const currentIslam =
    subject === 'islam' ? islamQuestions[currentIndex] : null;

  const triggerHaptic = (type: 'success' | 'error' | 'light') => {
    if (Platform.OS === 'web') return;
    if (type === 'success') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
    } else if (type === 'error') {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
    } else {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
  };

  const finishSession = async () => {
    const data = await loadAppData();
    const earnedStars = totalCount;

    // Cari stiker yang belum terbuka secara acak
    const randomSticker = pickRandomSticker(data.unlockedStickers);

    const updatedData = {
      ...data,
      stars: data.stars + earnedStars,
      unlockedStickers: randomSticker
        ? [...data.unlockedStickers, randomSticker.id]
        : data.unlockedStickers,
      stats: {
        ...data.stats,
        [subject]: {
          sessions: data.stats[subject].sessions + 1,
          correct: data.stats[subject].correct + totalCount,
        },
      },
    };

    await saveAppData(updatedData);

    router.replace({
      pathname: '/result',
      params: {
        subject,
        earnedStars: String(earnedStars),
        newStickerId: randomSticker ? randomSticker.id : '',
      },
    });
  };

  const goToNext = () => {
    triggerHaptic('light');
    if (currentIndex + 1 >= totalCount) {
      finishSession();
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setWrongAttempts(0);
    setWrongOptions([]);
    setShowHint(false);
    setIsCorrect(false);
    setNumpadValue('');
    setMood('idle');
    setMessage('Ayo lanjut ke soal berikutnya! ✨');
  };

  const handleAnswer = (selected: string) => {
    if (isCorrect) return;

    const correctAnswer =
      subject === 'math'
        ? String(currentMath?.answer)
        : String(currentIslam?.answer);

    if (selected === correctAnswer) {
      triggerHaptic('success');
      playCorrect();
      setIsCorrect(true);
      setMood('happy');
      setMessage('Hebat sekali! Jawabanmu benar! 🎉');

      // Matematika langsung lanjut otomatis; Agama Islam tunggu anak baca hikmah
      if (subject === 'math') {
        setTimeout(() => {
          goToNext();
        }, 850);
      }
    } else {
      triggerHaptic('error');
      playWrong();
      const nextWrong = wrongAttempts + 1;
      setWrongAttempts(nextWrong);
      setWrongOptions((prev) => [...prev, selected]);
      setNumpadValue('');
      setMood('encourage');
      setMessage('Belum tepat, yuk coba lagi pelan-pelan! 💪');

      if (nextWrong >= 2) {
        setShowHint(true);
      }
    }
  };

  const handleNumpadPress = (digit: string) => {
    if (isCorrect) return;
    triggerHaptic('light');
    if (digit === 'C') {
      setNumpadValue('');
    } else if (digit === 'OK') {
      if (numpadValue.length > 0) handleAnswer(numpadValue);
    } else if (numpadValue.length < 4) {
      setNumpadValue((prev) => prev + digit);
    }
  };

  if (totalCount === 0) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.center}>
          <Text style={styles.loadingText}>Menyiapkan soal...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const progressPercent = ((currentIndex + (isCorrect ? 1 : 0)) / totalCount) * 100;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.scroll}>
        {/* Bar Atas: Kembali, Progress, Hint */}
        <View style={styles.topBar}>
          <Pressable
            style={styles.backBtn}
            onPress={() => {
              triggerHaptic('light');
              router.back();
            }}
          >
            <Text style={styles.backText}>⬅️ Keluar</Text>
          </Pressable>

          <Text style={styles.counterText}>
            Soal {currentIndex + 1} / {totalCount}
          </Text>

          <Pressable
            style={styles.hintBtn}
            onPress={() => {
              triggerHaptic('light');
              setShowHint(true);
            }}
          >
            <Text style={styles.hintBtnText}>💡</Text>
          </Pressable>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressTrack}>
          <View style={[styles.progressFill, { width: `${progressPercent}%` }]} />
        </View>

        {/* Maskot Kuromi */}
        <KuromiMascot mood={mood} message={message} size={96} />

        {/* Kartu Soal */}
        <View style={styles.questionCard}>
          <Text
            style={
              subject === 'math' ? styles.mathQuestionText : styles.islamQuestionText
            }
          >
            {subject === 'math'
              ? currentMath?.questionText
              : currentIslam?.question}
          </Text>

          {subject === 'islam' && currentIslam?.audio && (
            <SurahAudioPlayer
              key={currentIslam.id}
              source={currentIslam.audio}
              autoPlay={soundEnabled}
            />
          )}

          {/* Bantuan Visual / Hint */}
          {showHint && (
            <View style={styles.hintBox}>
              {subject === 'math' && currentMath ? (
                currentMath.showVisualHint ? (
                  <Text style={styles.hintText}>
                    💡 Bantuan hitung:{'\n'}
                    {'🎀'.repeat(currentMath.a)} {currentMath.operator}{' '}
                    {'🎀'.repeat(currentMath.b)}
                  </Text>
                ) : (
                  <Text style={styles.hintText}>
                    💡 Coba hitung pelan-pelan atau gunakan jari ya!
                  </Text>
                )
              ) : (
                <Text style={styles.hintText}>💡 Petunjuk: {currentIslam?.hint}</Text>
              )}
            </View>
          )}
        </View>

        {/* Area Jawaban */}
        {subject === 'math' && inputMode === 'numpad' ? (
          <View style={styles.numpadWrap}>
            <View style={styles.numpadDisplay}>
              <Text style={styles.numpadDisplayText}>
                {numpadValue || '?'}
              </Text>
            </View>
            <View style={styles.numpadGrid}>
              {['1', '2', '3', '4', '5', '6', '7', '8', '9', 'C', '0', 'OK'].map(
                (key) => (
                  <Pressable
                    key={key}
                    style={[
                      styles.numpadKey,
                      key === 'OK' && styles.numpadKeyOk,
                      key === 'C' && styles.numpadKeyClear,
                    ]}
                    onPress={() => handleNumpadPress(key)}
                  >
                    <Text
                      style={[
                        styles.numpadKeyText,
                        (key === 'OK' || key === 'C') && { color: '#FFFFFF' },
                      ]}
                    >
                      {key}
                    </Text>
                  </Pressable>
                )
              )}
            </View>
          </View>
        ) : (
          <View style={styles.optionsGrid}>
            {(subject === 'math'
              ? currentMath?.options.map(String) || []
              : currentIslam?.options || []
            ).map((opt) => {
              const isWrong = wrongOptions.includes(opt);
              const isRight =
                isCorrect &&
                opt ===
                  (subject === 'math'
                    ? String(currentMath?.answer)
                    : String(currentIslam?.answer));

              return (
                <Pressable
                  key={opt}
                  disabled={isWrong || isCorrect}
                  style={[
                    styles.optionBtn,
                    subject === 'islam' && styles.optionBtnFull,
                    isWrong && styles.optionBtnWrong,
                    isRight && styles.optionBtnCorrect,
                  ]}
                  onPress={() => handleAnswer(opt)}
                >
                  <Text
                    style={[
                      styles.optionText,
                      isWrong && { color: COLORS.error },
                      isRight && { color: COLORS.success },
                    ]}
                  >
                    {opt}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        )}

        {/* Kartu Hikmah Khusus Agama Islam */}
        {subject === 'islam' && isCorrect && currentIslam && (
          <View style={styles.hikmahCard}>
            <Text style={styles.hikmahTitle}>✨ Hikmah & Ilmu Baru</Text>
            <Text style={styles.hikmahText}>{currentIslam.explanation}</Text>
            <Pressable style={styles.nextBtn} onPress={goToNext}>
              <Text style={styles.nextBtnText}>
                {currentIndex + 1 >= totalCount
                  ? 'Lihat Hadiah! 🎁'
                  : 'Soal Berikutnya ➡️'}
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: COLORS.bg },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  loadingText: { fontSize: 16, fontWeight: '700', color: COLORS.textMuted },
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
    marginBottom: 10,
  },
  backBtn: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  backText: { fontSize: 14, fontWeight: '700', color: COLORS.charcoal },
  counterText: { fontSize: 16, fontWeight: '800', color: COLORS.primaryDark },
  hintBtn: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.gold,
    borderWidth: 2,
    borderRadius: 14,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  hintBtnText: { fontSize: 16 },
  progressTrack: {
    height: 10,
    backgroundColor: COLORS.surfaceAlt,
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 10,
  },
  progressFill: {
    height: '100%',
    backgroundColor: COLORS.accent,
    borderRadius: 10,
  },
  questionCard: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 2,
    borderRadius: 24,
    padding: 22,
    alignItems: 'center',
    marginBottom: 16,
  },
  mathQuestionText: {
    fontSize: 38,
    fontWeight: '900',
    color: COLORS.charcoal,
    textAlign: 'center',
  },
  islamQuestionText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.charcoal,
    textAlign: 'center',
    lineHeight: 28,
  },
  hintBox: {
    marginTop: 14,
    backgroundColor: COLORS.accentLight,
    borderRadius: 14,
    padding: 12,
    width: '100%',
  },
  hintText: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.charcoal,
    textAlign: 'center',
    lineHeight: 22,
  },
  optionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    justifyContent: 'space-between',
  },
  optionBtn: {
    width: '48%',
    backgroundColor: COLORS.surface,
    borderColor: COLORS.primary,
    borderWidth: 2,
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
  },
  optionBtnFull: {
    width: '100%',
    paddingVertical: 15,
  },
  optionBtnWrong: {
    backgroundColor: COLORS.errorBg,
    borderColor: COLORS.error,
    opacity: 0.65,
  },
  optionBtnCorrect: {
    backgroundColor: COLORS.successBg,
    borderColor: COLORS.success,
  },
  optionText: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.charcoal,
    textAlign: 'center',
  },
  numpadWrap: { alignItems: 'center' },
  numpadDisplay: {
    width: '100%',
    backgroundColor: COLORS.surface,
    borderColor: COLORS.primary,
    borderWidth: 2,
    borderRadius: 16,
    paddingVertical: 12,
    marginBottom: 12,
    alignItems: 'center',
  },
  numpadDisplayText: { fontSize: 32, fontWeight: '900', color: COLORS.primary },
  numpadGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    justifyContent: 'center',
  },
  numpadKey: {
    width: '30%',
    backgroundColor: COLORS.surface,
    borderColor: COLORS.border,
    borderWidth: 2,
    borderRadius: 16,
    paddingVertical: 14,
    alignItems: 'center',
  },
  numpadKeyOk: { backgroundColor: COLORS.success, borderColor: COLORS.success },
  numpadKeyClear: { backgroundColor: COLORS.error, borderColor: COLORS.error },
  numpadKeyText: { fontSize: 22, fontWeight: '800', color: COLORS.charcoal },
  hikmahCard: {
    marginTop: 18,
    backgroundColor: COLORS.successBg,
    borderColor: COLORS.success,
    borderWidth: 2,
    borderRadius: 20,
    padding: 16,
  },
  hikmahTitle: {
    fontSize: 16,
    fontWeight: '900',
    color: COLORS.success,
    marginBottom: 6,
  },
  hikmahText: {
    fontSize: 15,
    fontWeight: '600',
    color: COLORS.charcoal,
    lineHeight: 22,
    marginBottom: 14,
  },
  nextBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: 'center',
  },
  nextBtnText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
});
