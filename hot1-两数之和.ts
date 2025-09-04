export {}
/* 
给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出 和为目标值 target  的那 两个 整数，并返回它们的数组下标。

你可以假设每种输入只会对应一个答案，并且你不能使用两次相同的元素。

你可以按任意顺序返回答案。

 

示例 1：

输入：nums = [2,7,11,15], target = 9
输出：[0,1]
解释：因为 nums[0] + nums[1] == 9 ，返回 [0, 1] 。
示例 2：

输入：nums = [3,2,4], target = 6
输出：[1,2]
示例 3：

输入：nums = [3,3], target = 6
输出：[0,1]
 

提示：

2 <= nums.length <= 104
-109 <= nums[i] <= 109
-109 <= target <= 109
只会存在一个有效答案

*/

// 暴力解法
// function twoSum(nums: number[], target: number): number[] {
//   const hash = new Map<number, number[]>();

//   for (let index = 0; index < nums.length; index++) {
//     const element = nums[index];
//     for (let jndex = index + 1; jndex < nums.length; jndex++) {
//       const el = nums[jndex];
//       const count = element + el;
//       hash.set(count, [index, jndex]);
//     }
//   }

//   const result = hash.get(target);

//   if (result !== null && result !== undefined) {
//     return result;
//   }

//   return [0, 0];
// }

// hash 破解

function twoSum(nums: number[], target: number): number[] {
  /* 
    哈希表存储：key --> 数组元素 value--> 数组元素对应的索引
    遍历数组查找 目标值减去当前的元素的差值是否存在当前哈希表中
  
  */

  const hash = new Map<number, number>();

  for (let index = 0; index < nums.length; index++) {
    const element = nums[index];

    const complement = target - element;

    if (hash.has(complement)) {
      return [hash.get(complement), index];
    }

    hash.set(element, index);
  }

  return [0, 0];
}

console.log(twoSum([2, 7, 11, 15], 9));
