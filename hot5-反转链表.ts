export {};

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

/* 
给你单链表的头节点 head ，请你反转链表，并返回反转后的链表。
 

示例 1：


输入：head = [1,2,3,4,5]
输出：[5,4,3,2,1]
示例 2：


输入：head = [1,2]
输出：[2,1]
示例 3：

输入：head = []
输出：[]
*/

// 数组转链表
function arrayToLinkedList(arr: number[]): ListNode | null {
  if (arr.length === 0) return null;

  const dummy = new ListNode(0); // 哨兵节点，方便操作
  let current = dummy;

  for (const num of arr) {
    current.next = new ListNode(num);
    current = current.next;
  }

  return dummy.next; // 返回真正的头节点
}

const head = arrayToLinkedList([1, 2, 3, 4, 5]);

function reverseList(head: ListNode | null): ListNode | null {
  if (!head) {
    return null;
  }
  let prev = null;
  let curr = head;

  while (curr !== null) {
    const next = curr.next;
    curr.next = prev;
    prev = curr;
    curr = next;
  }

  return prev;
}

console.log(reverseList(head).toString());
