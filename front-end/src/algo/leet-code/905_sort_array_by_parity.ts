const arrayNums = [1, 3, 22, 2, 4, 10, 11, 100, 201];

export function sortArrayByParity(nums: number[]): number[] {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    if (nums[left] % 2 === 1 && nums[right] % 2 === 0) {
      const temp = nums[left];
      nums[left] = nums[right];
      nums[right] = temp;
      left++;
      right--;
    } else if (nums[left] % 2 === 0) {
      left++;
    } else {
      right--;
    }
  }

  return nums;
}

console.log(sortArrayByParity(arrayNums));
