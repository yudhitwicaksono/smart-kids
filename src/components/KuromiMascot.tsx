import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path, Circle, Ellipse, G, Rect } from 'react-native-svg';
import { COLORS } from '../theme/colors';

export type MascotMood = 'idle' | 'happy' | 'encourage' | 'celebrate';

interface KuromiMascotProps {
  mood?: MascotMood;
  message?: string;
  size?: number;
}

export function KuromiMascot({
  mood = 'idle',
  message,
  size = 110,
}: KuromiMascotProps) {
  const isHappy = mood === 'happy' || mood === 'celebrate';
  const isEncourage = mood === 'encourage';

  return (
    <View style={styles.container}>
      {message ? (
        <View style={styles.bubble}>
          <Text style={styles.bubbleText}>{message}</Text>
        </View>
      ) : null}

      <Svg width={size} height={size} viewBox="0 0 120 120">
        {/* Telinga Kiri Topi Jester Hitam */}
        <Path
          d="M44 45 C32 22, 16 14, 15 24 C14 34, 26 48, 35 55 Z"
          fill="#1F1B24"
          stroke="#0F0D12"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <Circle
          cx="15"
          cy="22"
          r="7.5"
          fill="#EC4899"
          stroke="#1F1B24"
          strokeWidth="2"
        />
        <Circle cx="13" cy="20" r="2" fill="#FCE7F3" />

        {/* Telinga Kanan Topi Jester Hitam */}
        <Path
          d="M76 45 C88 22, 104 14, 105 24 C106 34, 94 48, 85 55 Z"
          fill="#1F1B24"
          stroke="#0F0D12"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <Circle
          cx="105"
          cy="22"
          r="7.5"
          fill="#EC4899"
          stroke="#1F1B24"
          strokeWidth="2"
        />
        <Circle cx="103" cy="20" r="2" fill="#FCE7F3" />

        {/* Kerah Jester Ungu Pastel */}
        <Path
          d="M32 88 L46 104 L60 94 L74 104 L88 88 Z"
          fill="#C084FC"
          stroke="#1F1B24"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <Circle
          cx="46"
          cy="105"
          r="4"
          fill="#EC4899"
          stroke="#1F1B24"
          strokeWidth="1.8"
        />
        <Circle
          cx="74"
          cy="105"
          r="4"
          fill="#EC4899"
          stroke="#1F1B24"
          strokeWidth="1.8"
        />

        {/* Tudung Hitam */}
        <Ellipse
          cx="60"
          cy="64"
          rx="33"
          ry="29"
          fill="#1F1B24"
          stroke="#0F0D12"
          strokeWidth="2.5"
        />

        {/* Wajah Putih Kelinci */}
        <Ellipse
          cx="60"
          cy="70"
          rx="25"
          ry="20"
          fill="#FFFFFF"
          stroke="#1F1B24"
          strokeWidth="2"
        />

        {/* Ikon Tengkorak Pink Imut di Dahi */}
        <G transform="translate(60, 44)">
          <Circle
            cx="0"
            cy="0"
            r="7"
            fill="#EC4899"
            stroke="#1F1B24"
            strokeWidth="1.5"
          />
          <Rect
            x="-4"
            y="4.5"
            width="8"
            height="4"
            rx="1.8"
            fill="#EC4899"
            stroke="#1F1B24"
            strokeWidth="1.5"
          />
          <Circle cx="-2.4" cy="-0.5" r="1.4" fill="#1F1B24" />
          <Circle cx="2.4" cy="-0.5" r="1.4" fill="#1F1B24" />
        </G>

        {/* Pipi Merona */}
        <Ellipse cx="40" cy="73" rx="4.5" ry="2.8" fill="#F9A8D4" opacity="0.85" />
        <Ellipse cx="80" cy="73" rx="4.5" ry="2.8" fill="#F9A8D4" opacity="0.85" />

        {/* Hidung Pink */}
        <Ellipse cx="60" cy="70" rx="2.5" ry="1.8" fill="#EC4899" />

        {/* Mata Berdasarkan Mood */}
        {isHappy ? (
          <G>
            <Path
              d="M42 68 Q47 61 52 68"
              stroke="#1F1B24"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            <Path
              d="M68 68 Q73 61 78 68"
              stroke="#1F1B24"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </G>
        ) : (
          <G>
            <Ellipse cx="47" cy="67" rx="4.2" ry="5.5" fill="#1F1B24" />
            <Circle cx="48.5" cy="65" r="1.5" fill="#FFFFFF" />
            <Ellipse cx="73" cy="67" rx="4.2" ry="5.5" fill="#1F1B24" />
            <Circle cx="74.5" cy="65" r="1.5" fill="#FFFFFF" />
          </G>
        )}

        {/* Mulut Berdasarkan Mood */}
        {isEncourage ? (
          <Path
            d="M56 75 Q60 78 64 75"
            stroke="#1F1B24"
            strokeWidth="2.4"
            fill="none"
            strokeLinecap="round"
          />
        ) : isHappy ? (
          <Path
            d="M53 73 Q60 82 67 73 Z"
            fill="#EC4899"
            stroke="#1F1B24"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        ) : (
          <Path
            d="M55 74 Q60 79 65 74"
            stroke="#1F1B24"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
          />
        )}
      </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
  },
  bubble: {
    backgroundColor: COLORS.surface,
    borderColor: COLORS.accentSoft,
    borderWidth: 2,
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginBottom: 6,
    maxWidth: 300,
  },
  bubbleText: {
    color: COLORS.primary,
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
});
