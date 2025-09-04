export {}
/* 
给你两个单链表的头节点 headA 和 headB ，请你找出并返回两个单链表相交的起始节点。如果两个链表不存在相交节点，返回 null 。

图示两个链表在节点 c1 开始相交：



题目数据 保证 整个链式结构中不存在环。

注意，函数返回结果后，链表必须 保持其原始结构 。

自定义评测：

评测系统 的输入如下（你设计的程序 不适用 此输入）：

intersectVal - 相交的起始节点的值。如果不存在相交节点，这一值为 0
listA - 第一个链表
listB - 第二个链表
skipA - 在 listA 中（从头节点开始）跳到交叉节点的节点数
skipB - 在 listB 中（从头节点开始）跳到交叉节点的节点数
评测系统将根据这些输入创建链式数据结构，并将两个头节点 headA 和 headB 传递给你的程序。如果程序能够正确返回相交节点，那么你的解决方案将被 视作正确答案 。

 

示例 1：



输入：intersectVal = 8, listA = [4,1,8,4,5], listB = [5,6,1,8,4,5], skipA = 2, skipB = 3
输出：Intersected at '8'
解释：相交节点的值为 8 （注意，如果两个链表相交则不能为 0）。
从各自的表头开始算起，链表 A 为 [4,1,8,4,5]，链表 B 为 [5,6,1,8,4,5]。
在 A 中，相交节点前有 2 个节点；在 B 中，相交节点前有 3 个节点。
— 请注意相交节点的值不为 1，因为在链表 A 和链表 B 之中值为 1 的节点 (A 中第二个节点和 B 中第三个节点) 是不同的节点。换句话说，它们在内存中指向两个不同的位置，而链表 A 和链表 B 中值为 8 的节点 (A 中第三个节点，B 中第四个节点) 在内存中指向相同的位置。
 

示例 2：



输入：intersectVal = 2, listA = [1,9,1,2,4], listB = [3,2,4], skipA = 3, skipB = 1
输出：Intersected at '2'
解释：相交节点的值为 2 （注意，如果两个链表相交则不能为 0）。
从各自的表头开始算起，链表 A 为 [1,9,1,2,4]，链表 B 为 [3,2,4]。
在 A 中，相交节点前有 3 个节点；在 B 中，相交节点前有 1 个节点。
示例 3：



输入：intersectVal = 0, listA = [2,6,4], listB = [1,5], skipA = 3, skipB = 2
输出：No intersection
解释：从各自的表头开始算起，链表 A 为 [2,6,4]，链表 B 为 [1,5]。
由于这两个链表不相交，所以 intersectVal 必须为 0，而 skipA 和 skipB 可以是任意值。
这两个链表不相交，因此返回 null 。
 

提示：

listA 中节点数目为 m
listB 中节点数目为 n
1 <= m, n <= 3 * 104
1 <= Node.val <= 105
0 <= skipA <= m
0 <= skipB <= n
如果 listA 和 listB 没有交点，intersectVal 为 0
如果 listA 和 listB 有交点，intersectVal == listA[skipA] == listB[skipB]
*/

class ListNode {
  val: number;
  next: ListNode | null;
  constructor(val?: number, next?: ListNode | null) {
    this.val = val === undefined ? 0 : val;
    this.next = next === undefined ? null : next;
  }

  toString() {
    let res: number[] = [];
    let cur: ListNode | null = this;
    while (cur) {
      res.push(cur.val);
      cur = cur.next;
    }
    return res.join(" -> ");
  }
}

// 暴力穷举
// function getIntersectionNode(
//   headA: ListNode | null,
//   headB: ListNode | null
// ): ListNode | null {
//   let tragetA = headA;
//   let targetB = headB;

//   while (tragetA !== null) {
//     targetB = headB;
//     while (targetB !== null) {
//       if (tragetA === targetB) {
//         return tragetA;
//       }
//       targetB = targetB.next;
//     }
//     tragetA = tragetA.next;
//   }

//   return tragetA;
// }

// hash取值
// function getIntersectionNode(
//   headA: ListNode | null,
//   headB: ListNode | null
// ): ListNode | null {
//   const hash = new Set<ListNode>();
//   let target = headA;
//   while (target !== null) {
//     hash.add(target);
//     target = target.next;
//   }
//   target = headB;
//   while (target !== null && !hash.has(target)) {
//     target = target.next;
//   }

//   return target;
// }

// 双指针
function getIntersectionNode(
  headA: ListNode | null,
  headB: ListNode | null
): ListNode | null {
  /* 
    原理：a 链表长度为m，b链表长度为n，a链表不相交的长度为x，b链表不相交长度为y，相交后的长度为z
    如果 m = n,也就是a链表的长度和b链表长度相等，那么相交的话，a = b，第一轮循环就可以找到相交节点
    如果 m != m,那么相交的话，a + c + b = b + c + a,第二轮会找到相交节点
  */

  let tragetF = headA;
  let targetS = headB;
  while (tragetF !== targetS) {
    tragetF = tragetF ? tragetF.next : headB;
    targetS = targetS ? targetS.next : headA;
  }

  return tragetF;
}

const nodeA4 = new ListNode(4);
const nodeA1 = new ListNode(1);
const nodeB5 = new ListNode(5);
const nodeB6 = new ListNode(6);
const nodeB1 = new ListNode(1);
const node8 = new ListNode(8);
const node4 = new ListNode(4);
const node5 = new ListNode(5);

nodeA4.next = nodeA1;
nodeA1.next = node8;
nodeB5.next = nodeB6;
nodeB6.next = nodeB1;
nodeB1.next = node8;

node8.next = node4;
node4.next = node5;

const headA = nodeA4;
const headB = nodeB5;

console.log(headA.toString());
console.log(headB.toString());

const result = getIntersectionNode(headA, headB);

console.log(result.toString());
