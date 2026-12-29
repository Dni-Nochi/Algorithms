// const array = [4, 3, 2, 1, 2, 33];

export function linearSearch(arr: number[], target: number): number {
  for (let i = 0; i < arr.length; i++) {
    if (target === arr[i]) {
      return i;
    }
  }

  return 0;
}

// console.log(linearSearch(array, 33));
