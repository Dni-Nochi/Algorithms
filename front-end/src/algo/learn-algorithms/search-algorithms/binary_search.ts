// // const array = [
// //   1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20,
// // ];

// export function binarySearch(arr: number[], target: number): number {
//   let left = 0;
//   let right = arr.length - 1;
//   let resualt = -1;
//   while (left <= right) {
//     const mid = Math.floor((left + right) / 2);

//     if (arr[mid] === target) {
//       resualt = mid;
//       return resualt;
//     } else if (target > arr[mid]) {
//       left = mid + 1;
//     } else {
//       right = mid - 1;
//     }
//   }

//   return resualt;
// }

// // binarySearch(array, 16);
