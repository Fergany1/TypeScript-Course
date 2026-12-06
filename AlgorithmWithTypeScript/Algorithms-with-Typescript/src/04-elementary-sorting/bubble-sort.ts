import type { Comparator } from '../types';
import { numberComparator } from '../types';

/**
 * Sorts an array in place using the bubble sort algorithm.
 *
 * Time complexity: O(n²) in all cases
 * Space complexity: O(1)
 */
export function bubbleSort<T>(
  elements: T[],
  comparator: Comparator<T> = numberComparator as Comparator<T>,
): T[] {
  for (let k = 0; k < elements.length - 1; k++) {
    for (let i = 1; i < elements.length - k; i++) {
      if (comparator(elements[i - 1]!, elements[i]!) > 0) {
        const temp = elements[i - 1]!;
        elements[i - 1] = elements[i]!;
        elements[i] = temp;
      }
    }
  }
  return elements;
}
