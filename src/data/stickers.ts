export interface Sticker {
  id: string;
  name: string;
  emoji: string;
  category: 'kuromi' | 'islam';
}

export const STICKERS: Sticker[] = [
  // Tema Kuromi
  { id: 'k-hat', name: 'Topi Jester', emoji: '🃏', category: 'kuromi' },
  { id: 'k-ribbon', name: 'Pita Pink', emoji: '🎀', category: 'kuromi' },
  { id: 'k-cupcake', name: 'Cupcake Ungu', emoji: '🧁', category: 'kuromi' },
  { id: 'k-crown', name: 'Mahkota Mini', emoji: '👑', category: 'kuromi' },
  { id: 'k-heart', name: 'Hati Ungu', emoji: '💜', category: 'kuromi' },
  { id: 'k-star', name: 'Bintang Ajaib', emoji: '🌟', category: 'kuromi' },
  { id: 'k-candy', name: 'Permen Manis', emoji: '🍬', category: 'kuromi' },
  { id: 'k-diary', name: 'Buku Harian', emoji: '📔', category: 'kuromi' },
  { id: 'k-balloon', name: 'Balon Pesta', emoji: '🎈', category: 'kuromi' },
  { id: 'k-medal', name: 'Medali Juara', emoji: '🏅', category: 'kuromi' },

  // Tema Islami Pastel
  { id: 'i-mosque', name: 'Masjid Pastel', emoji: '🕌', category: 'islam' },
  { id: 'i-crescent', name: 'Bulan Sabit', emoji: '🌙', category: 'islam' },
  { id: 'i-lantern', name: 'Lentera Cahaya', emoji: '🏮', category: 'islam' },
  { id: 'i-tasbih', name: 'Tasbih Pink', emoji: '📿', category: 'islam' },
  { id: 'i-quran', name: 'Al-Qur’an Mini', emoji: '📖', category: 'islam' },
  { id: 'i-kaaba', name: 'Ka’bah Mini', emoji: '🕋', category: 'islam' },
  { id: 'i-dates', name: 'Kurma Manis', emoji: '🌴', category: 'islam' },
  { id: 'i-dua', name: 'Tangan Berdoa', emoji: '🤲', category: 'islam' },
  { id: 'i-sparkle', name: 'Cahaya Ilmu', emoji: '✨', category: 'islam' },
  { id: 'i-trophy', name: 'Piala Anak Sholeh', emoji: '🏆', category: 'islam' },
];
