import React, { useEffect, useRef } from 'react';
import { Pressable, Text, StyleSheet } from 'react-native';
import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';
import { COLORS } from '../theme/colors';

interface SurahAudioPlayerProps {
  source: number;
  autoPlay?: boolean;
}

export function SurahAudioPlayer({ source, autoPlay = true }: SurahAudioPlayerProps) {
  const playerRef = useRef<AudioPlayer | null>(null);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});

    const player = createAudioPlayer(source);
    playerRef.current = player;

    if (autoPlay) {
      try {
        player.play();
      } catch (e) {
        console.warn('Gagal memutar audio surat:', e);
      }
    }

    return () => {
      player.remove();
      playerRef.current = null;
    };
  }, [source, autoPlay]);

  const handleReplay = async () => {
    const player = playerRef.current;
    if (!player) return;
    try {
      await player.seekTo(0);
      player.play();
    } catch (e) {
      console.warn('Gagal memutar ulang audio surat:', e);
    }
  };

  return (
    <Pressable style={styles.audioBtn} onPress={handleReplay}>
      <Text style={styles.audioBtnText}>🔊 Putar Ulang Bacaan Surat</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  audioBtn: {
    marginTop: 14,
    backgroundColor: COLORS.primary,
    borderRadius: 16,
    paddingVertical: 12,
    paddingHorizontal: 18,
    alignItems: 'center',
  },
  audioBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
