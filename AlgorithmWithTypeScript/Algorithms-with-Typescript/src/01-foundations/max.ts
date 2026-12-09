/**
 * Finds the maximum element in an array.
 * Returns undefined for an empty array.
 *
 * Time complexity: O(n)
 * Space complexity: O(1)
 */
// export function max(elements: number[]): number | undefined {
//   let result: number | undefined;

//   for (const element of elements) {
//     if (result === undefined || element > result) {
//       result = element;
//     }
//   }
//   return result;
// }

// console.log(max([2,3,4,6]));

// export function max(elements: number[]): number | undefined {
//   let reuslt: number | undefined;
//   for(const element of elements){
//     if(reuslt === undefined || element > reuslt){
//       reuslt = element
//     }
//   }
//   return reuslt;
// }

export function min(elements: number[]): number | undefined {
  let reuslt: number | undefined;
  for(const element of elements){
    if(reuslt === undefined || element < reuslt){
      reuslt = element
    }
  }
  return reuslt;
}

console.log(min([4,7,2,0]));

