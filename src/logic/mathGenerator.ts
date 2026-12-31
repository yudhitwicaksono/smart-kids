export type MathOperator = '+' | '-' | '×' | '÷';
export type Difficulty = 'mudah' | 'sedang' | 'sulit';

export interface MathQuestion {
  a: number;
  b: number;
  operator: MathOperator;
  questionText: string;
  answer: number;
  options: number[];
  showVisualHint: boolean; // True jika angka kecil (<= 20)
}

const randomInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export function generateMathQuestion(
  operator: MathOperator,
  difficulty: Difficulty
): MathQuestion {
  let a = 1;
  let b = 1;
  let answer = 2;

  const maxAddSub = difficulty === 'mudah' ? 10 : difficulty === 'sedang' ? 20 : 50;
  const maxMulDiv = difficulty === 'mudah' ? 5 : difficulty === 'sedang' ? 10 : 12;

  if (operator === '+') {
    a = randomInt(1, maxAddSub);
    b = randomInt(1, maxAddSub);
    answer = a + b;
  } else if (operator === '-') {
    a = randomInt(2, maxAddSub);
    b = randomInt(1, a); // Pastikan hasil tidak negatif
    answer = a - b;
  } else if (operator === '×') {
    a = randomInt(1, maxMulDiv);
    b = randomInt(1, maxMulDiv);
    answer = a * b;
  } else {
    // Pembagian: buat dari perkalian terbalik agar selalu bulat
    b = randomInt(1, maxMulDiv);
    answer = randomInt(1, maxMulDiv);
    a = b * answer;
  }

  // Buat 3 pilihan pengecoh (distractor) yang dekat dengan jawaban asli
  const optionSet = new Set<number>([answer]);
  let guard = 0;
  while (optionSet.size < 4 && guard < 30) {
    guard++;
    const delta = randomInt(-4, 4);
    const candidate = answer + (delta === 0 ? 1 : delta);
    if (candidate >= 0) {
      optionSet.add(candidate);
    }
  }

  const options = Array.from(optionSet).sort(() => Math.random() - 0.5);

  return {
    a,
    b,
    operator,
    questionText: `${a} ${operator} ${b} = ?`,
    answer,
    options,
    showVisualHint: (operator === '+' || operator === '-') && a <= 15 && b <= 15,
  };
}
