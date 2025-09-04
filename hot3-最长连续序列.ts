export {}
/* 
给定一个未排序的整数数组 nums ，找出数字连续的最长序列（不要求序列元素在原数组中连续）的长度。

请你设计并实现时间复杂度为 O(n) 的算法解决此问题。

 

示例 1：

输入：nums = [100,4,200,1,3,2]
输出：4
解释：最长数字连续序列是 [1, 2, 3, 4]。它的长度为 4。
示例 2：

输入：nums = [0,3,7,2,5,8,4,6,0,1]
输出：9
示例 3：

输入：nums = [1,0,1,2]
输出：3
 

提示：

0 <= nums.length <= 105
-109 <= nums[i] <= 109
*/
function longestConsecutive(nums: number[]): number {
  if (!nums || nums.length === 0) {
    return 0;
  }

  /* 
    1. 从小到大排序
    2. 遍历，后一项减去前一项看是否为1
    3. 两个值 一个存储目前的最长长度，一个存储目前长度
  */
  let currentLength = 1;
  let historyLength = 1;

  // 排序
  const sortNums = nums.sort((a, b) => a - b);

  // 遍历
  for (let index = 1; index < sortNums.length; index++) {
    const currentEle = sortNums[index];
    const frontEle = sortNums[index - 1];
    const complement = currentEle - frontEle;

    if (complement === 1) {
      currentLength += 1;
    } else if (complement === 0) {
    } else {
      currentLength = 1;
    }

    if (currentLength > historyLength) {
      historyLength = currentLength;
    }
  }

  return historyLength;
}

console.log(longestConsecutive([0]));
