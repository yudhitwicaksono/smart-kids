import { useCallback, useEffect, useRef } from 'react';
import { AudioPlayer, createAudioPlayer, setAudioModeAsync } from 'expo-audio';

const correctSource = require('../../assets/sounds/correct.wav');
const wrongSource = require('../../assets/sounds/wrong.wav');
const winSource = require('../../assets/sounds/win.wav');

export function useGameSounds(enabled: boolean) {
  const correctRef = useRef<AudioPlayer | null>(null);
  const wrongRef = useRef<AudioPlayer | null>(null);
  const winRef = useRef<AudioPlayer | null>(null);

  useEffect(() => {
    setAudioModeAsync({ playsInSilentMode: true }).catch(() => {});

    const correctPlayer = createAudioPlayer(correctSource);
    const wrongPlayer = createAudioPlayer(wrongSource);
    const winPlayer = createAudioPlayer(winSource);

    correctRef.current = correctPlayer;
    wrongRef.current = wrongPlayer;
    winRef.current = winPlayer;

    return () => {
      correctPlayer.remove();
      wrongPlayer.remove();
      winPlayer.remove();
      correctRef.current = null;
      wrongRef.current = null;
      winRef.current = null;
    };
  }, []);

  const playSound = useCallback(
    async (player: AudioPlayer | null) => {
      if (!enabled || !player) return;
      try {
        await player.seekTo(0);
        player.play();
      } catch (e) {
        console.warn('Gagal memutar efek suara:', e);
      }
    },
    [enabled]
  );

  const playCorrect = useCallback(
    () => playSound(correctRef.current),
    [playSound]
  );

  const playWrong = useCallback(
    () => playSound(wrongRef.current),
    [playSound]
  );

  const playWin = useCallback(
    () => playSound(winRef.current),
    [playSound]
  );

  return { playCorrect, playWrong, playWin };
}
