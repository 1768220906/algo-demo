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

const head = arrayToLinkedList([1, 2, 2, 1]);

// 双指针
// function isPalindrome(head: ListNode | null): boolean {
//   /*
//     数组存值双指针判断
//   */

//   let curr = head;
//   const arr = [];
//   while (curr !== null) {
//     arr.push(curr.val);
//     curr = curr.next;
//   }

//   for (let index = 0; index < arr.length; index++) {
//     const left = arr[index];
//     const right = arr[arr.length - index - 1];
//     if (left !== right) {
//       return false;
//     }
//   }
//   return true;
// }

// 递归
function isPalindrome(head: ListNode | null): boolean {
  /* 
    利用递归的特性进行对比，递 从左往右 归从右往左 进行两边的对比
  
  */

  let left = head;

  const traverse = (right: ListNode | null) => {
    if (right === null) {
      return true;
    }

    let res = traverse(right.next);
    if (!res) {
      return false;
    }
    if (left.val !== right.val) {
      return false;
    }
    left = left.next;
    return true;
  };

  return traverse(head);
}

console.log(isPalindrome(head));
