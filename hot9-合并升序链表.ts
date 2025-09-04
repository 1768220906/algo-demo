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

const headA = arrayToLinkedList([5]);
const headB = arrayToLinkedList([1, 2, 4]);

// 暴力穷举
// function mergeTwoLists(
//   list1: ListNode | null,
//   list2: ListNode | null
// ): ListNode | null {
//   let curA = list1;
//   let curB = list2;
//   const arr = [];

//   while (curA !== null || curB !== null) {
//     if (curA !== null) {
//       arr.push(curA.val);
//       curA = curA.next;
//     }
//     if (curB !== null) {
//       arr.push(curB.val);
//       curB = curB.next;
//     }
//   }

//   const sortArr = arr.sort((a, b) => a - b);

//   // 数组转链表
//   function arrayToLinkedList(arr: number[]): ListNode | null {
//     if (arr.length === 0) return null;

//     const dummy = new ListNode(0); // 哨兵节点，方便操作
//     let current = dummy;

//     for (const num of arr) {
//       current.next = new ListNode(num);
//       current = current.next;
//     }

//     return dummy.next; // 返回真正的头节点
//   }

//   return arrayToLinkedList(sortArr);
// }

function mergeTwoLists(
  list1: ListNode | null,
  list2: ListNode | null
): ListNode | null {
  if (list1 === null) {
    return list2;
  }

  if (list2 === null) {
    return list1;
  }

  if (list1.val < list2.val) {
    list1.next = mergeTwoLists(list1.next, list2);
    return list1;
  }

  list2.next = mergeTwoLists(list2.next, list1);
  return list2;
}

console.log(mergeTwoLists(headA, headB).toString());
