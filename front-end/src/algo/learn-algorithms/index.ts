// // Search Algorithms
// // export { linearSearch } from './search-algorithms/linear_search';
// // export { binarySearch } from './search-algorithms/binary_search';

// // Sorting Algorithms
// // export { bubbleSort } from './sorting-algorithms/bubble-sort';
// // export { insertSort } from './sorting-algorithms/insert-sort';
// // export {} from './sorting-algorithms/quick-sort';
// // export {} from './sorting-algorithms/merge-sort';
// // export { selectionSort } from './sorting-algorithms/selection-sort';
// // export { singlyLinkedList } from './linked-list/singly-linked-list';

// // TEST, все виды сортировок.
// // bubble
// const array = [8, 20, -2, 4, -6];
// // function bubbleSortT(arr: number[]) {
// //   let swapped;
// //   do {
// //     swapped = false;
// //     for (let i = 0; i < arr.length - 1; i++) {
// //       if (arr[i] > arr[i + 1]) {
// //         const temp = arr[i];
// //         arr[i] = arr[i + 1];
// //         arr[i + 1] = temp;
// //         swapped = true;
// //       }
// //     }
// //   } while (swapped);
// //   return arr;
// // }

// // console.log(bubbleSortT(array));

// //INSERT sort

// // function insertSortT(arr: number[]) {
// //   for (let i = 1; i < arr.length; i++) {
// //     const numberSort = arr[i];
// //     let j = i - 1;

// //     while (j >= 0 && arr[j] > numberSort) {
// //       arr[j + 1] = arr[j];
// //       j = j - 1;
// //     }
// //     arr[j + 1] = numberSort;
// //   }
// //   return arr;
// // }

// // console.log(insertSortT(array));

// // Quick sort test

// // function quickSortT(arr: number[]): number[] {
// //   if (arr.length <= 1) {
// //     return arr;
// //   }
// //   const pivotIndex = Math.floor(Math.random() * arr.length);
// //   const pivot = arr[pivotIndex];
// //   const left: number[] = [];
// //   const right: number[] = [];
// //   for (let i = 0; i < arr.length; i++) {
// //     if (i === pivotIndex) {
// //       continue;
// //     }

// //     if (arr[i] < pivot) {
// //       left.push(arr[i]);
// //     } else {
// //       right.push(arr[i]);
// //     }
// //   }

// //   console.log(left, pivot, right);
// //   return [...quickSortT(left), pivot, ...quickSortT(right)];
// // }

// // console.log(quickSortT(array));
// console.log(array);
// function quickSortTwoPointer(
//   arr: number[],
//   left: number = 0,
//   right: number = arr.length - 1,
// ): number[] {
//   if (left >= right) {
//     return arr;
//   }

//   const index = partition(arr, left, right);
//   quickSortTwoPointer(arr, left, index - 1);
//   quickSortTwoPointer(arr, index, right);
//   return arr;
// }

// function partition(arr: number[], left: number, right: number): number {
//   const pivotIndex = Math.floor((left + right) / 2);
//   const pivot = arr[pivotIndex];
//   let i = left;
//   let j = right;

//   while (i <= j) {
//     if (arr[i] < pivot) {
//       i++;
//     } else if (arr[j] > pivot) {
//       j--;
//     } else {
//       const temp = arr[i];
//       arr[i] = arr[j];
//       arr[j] = temp;
//       i++;
//       j--;
//     }
//   }
//   return i;
// }

// console.log(quickSortTwoPointer(array));
//Quick sortT2
