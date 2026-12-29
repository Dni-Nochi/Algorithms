// export function romanInteger(s: string): number {
//   const romanNotation = new Map<string, number>();
//   romanNotation.set('I', 1);
//   romanNotation.set('V', 5);
//   romanNotation.set('X', 10);
//   romanNotation.set('L', 50);
//   romanNotation.set('C', 100);
//   romanNotation.set('D', 500);
//   romanNotation.set('M', 1000);
//   let count = 0;
//   for (let i = 0; i < s.length; i++) {
//     if (romanNotation.has(s[i])) {
//       if (s[i] + s[i + 1] === 'I' + 'V') {
//         count = count + 4;
//         i++;
//         continue;
//       }
//       if (s[i] + s[i + 1] === 'I' + 'X') {
//         count = count + 9;
//         i++;
//         continue;
//       }
//       if (s[i] + s[i + 1] === 'X' + 'L') {
//         count = count + 40;
//         i++;
//         continue;
//       }
//       if (s[i] + s[i + 1] === 'X' + 'C') {
//         count = count + 90;
//         i++;
//         continue;
//       }

//       if (s[i] + s[i + 1] === 'C' + 'D') {
//         count = count + 400;
//         i++;
//         continue;
//       }

//       if (s[i] + s[i + 1] === 'C' + 'M') {
//         count = count + 900;
//         i++;
//         continue;
//       }
//       count = count + (romanNotation.get(s[i]) ?? 0);
//     }
//   }
//   return count;
// }

// console.log(
//   `I born in ${romanInteger('MMIV')} but soon ${romanInteger('MMXXVII')}`,
// );
