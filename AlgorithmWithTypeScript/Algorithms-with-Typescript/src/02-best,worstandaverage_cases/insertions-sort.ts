import { numberComparator, Comparator } from "../types";

export function insertionSort <T>(
    elements: T[],
    comparator: Comparator<T> = numberComparator as Comparator<T>,
): T[] {
    const copy = elements.slice(0);

    for(let i = 1 ; i < copy.length ; i++){
        const toInsert = copy[i]!;
        
        let insertIndex = i - 1;
        while(insertIndex >= 0 && comparator(toInsert , copy[insertIndex]!) < 0){
            copy[insertIndex + 1] = copy[insertIndex]!;
            insertIndex--;
        }
        insertIndex++;
        copy[insertIndex] = toInsert;
    }
    return copy;
}

const array = [1,4,6,2,5,3,10];
console.log(insertionSort(array))