import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = '@belajar_kuromi_data_v1';

export type InputMode = 'multiple-choice' | 'numpad';

export interface AppData {
  stars: number;
  unlockedStickers: string[];
  settings: {
    soundEnabled: boolean;
    inputMode: InputMode;
  };
  stats: {
    math: { sessions: number; correct: number };
    islam: { sessions: number; correct: number };
  };
}

export const DEFAULT_APP_DATA: AppData = {
  stars: 0,
  unlockedStickers: [],
  settings: {
    soundEnabled: true,
    inputMode: 'multiple-choice',
  },
  stats: {
    math: { sessions: 0, correct: 0 },
    islam: { sessions: 0, correct: 0 },
  },
};

export async function loadAppData(): Promise<AppData> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_APP_DATA;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_APP_DATA,
      ...parsed,
      settings: { ...DEFAULT_APP_DATA.settings, ...parsed.settings },
      stats: {
        math: { ...DEFAULT_APP_DATA.stats.math, ...parsed.stats?.math },
        islam: { ...DEFAULT_APP_DATA.stats.islam, ...parsed.stats?.islam },
      },
    };
  } catch {
    return DEFAULT_APP_DATA;
  }
}

export async function saveAppData(data: AppData): Promise<void> {
  try {
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn('Gagal menyimpan data:', e);
  }
}

export async function resetAppData(): Promise<AppData> {
  await saveAppData(DEFAULT_APP_DATA);
  return DEFAULT_APP_DATA;
}
