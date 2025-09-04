export {}
/* 
给你一个字符串数组，请你将 字母异位词 组合在一起。可以按任意顺序返回结果列表。

 

示例 1:

输入: strs = ["eat", "tea", "tan", "ate", "nat", "bat"]

输出: [["bat"],["nat","tan"],["ate","eat","tea"]]

解释：

在 strs 中没有字符串可以通过重新排列来形成 "bat"。
字符串 "nat" 和 "tan" 是字母异位词，因为它们可以重新排列以形成彼此。
字符串 "ate" ，"eat" 和 "tea" 是字母异位词，因为它们可以重新排列以形成彼此。
示例 2:

输入: strs = [""]

输出: [[""]]

示例 3:

输入: strs = ["a"]

输出: [["a"]]

 

提示：

1 <= strs.length <= 104
0 <= strs[i].length <= 100
strs[i] 仅包含小写字母
*/

function groupAnagrams(strs: string[]): string[][] {
  /* 
    便遍历数组，将每个字符串重新排序，排序后的字符串放进hash表中，最后输出hash表的值
    hash表：key --> 排序后的字符串，value --> 字符串数组 原始值
  */

  const hash = new Map<string, string[]>();

  for (let index = 0; index < strs.length; index++) {
    const element = strs[index];
    const sortElement = element.split("").sort().join();
    if (hash.has(sortElement)) {
      const value = hash.get(sortElement);
      value.push(element);
      hash.set(sortElement, value);
    } else {
      hash.set(sortElement, [element]);
    }
  }

  const result = hash.values();

  return Array.from(result);
}
