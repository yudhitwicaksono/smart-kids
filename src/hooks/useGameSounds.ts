import { useCallback } from 'react';
import { useAudioPlayer } from 'expo-audio';

const correctSource = require('../../assets/sounds/correct.mp3');
const wrongSource = require('../../assets/sounds/wrong.mp3');
const winSource = require('../../assets/sounds/win.mp3');

export function useGameSounds(enabled: boolean) {
  const correctPlayer = useAudioPlayer(correctSource);
  const wrongPlayer = useAudioPlayer(wrongSource);
  const winPlayer = useAudioPlayer(winSource);

  const playCorrect = useCallback(() => {
    if (!enabled) return;
    correctPlayer.seekTo(0);
    correctPlayer.play();
  }, [enabled, correctPlayer]);

  const playWrong = useCallback(() => {
    if (!enabled) return;
    wrongPlayer.seekTo(0);
    wrongPlayer.play();
  }, [enabled, wrongPlayer]);

  const playWin = useCallback(() => {
    if (!enabled) return;
    winPlayer.seekTo(0);
    winPlayer.play();
  }, [enabled, winPlayer]);

  return { playCorrect, playWrong, playWin };
}
