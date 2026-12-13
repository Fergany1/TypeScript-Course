export function isPerfect(n: number): boolean {
  if (n <= 1) {
    return false;
  }

  let sum = 1; // 1 is always a proper divisor for n > 1
  const limit = Math.floor(Math.sqrt(n));

  for (let i = 2; i <= limit; i++) {
    if (n % i === 0) {
      sum += i;
      const partner = n / i;
      // Avoid adding the same divisor twice if n is a perfect square
      if (partner !== i) {
        sum += partner;
      }
    }
  }

  return sum === n;
}

export function findPerfectNumbersUpTo(max: number): number[] {
  const perfectNumbers: number[] = [];
  for (let current = 2; current <= max; current++) {
    if (isPerfect(current)) {
      perfectNumbers.push(current);
    }
  }
  return perfectNumbers;
}

// Output: [6, 28, 496, 8128]
console.log(findPerfectNumbersUpTo(10000));
