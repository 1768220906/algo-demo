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

const node3 = new ListNode(3);
const node2 = new ListNode(2);
const node0 = new ListNode(0);
const nodeL4 = new ListNode(-4);

node3.next = node2;
node2.next = node0;
node0.next = nodeL4;
nodeL4.next = node2;

const head = node3;

// 哈希表
// function hasCycle(head: ListNode | null): boolean {
//   const hash = new Set();
//   let curr = head;

//   while (curr !== null) {
//     if (hash.has(curr)) {
//       return true;
//     }

//     hash.add(curr);
//     curr = curr.next;
//   }

//   return false;
// }

// 快慢指针
function hasCycle(head: ListNode | null): boolean {
  /* 
    慢指针的速度为v，快指针的速度为2v，环外长度为a，环长度为b，
    快慢指针相遇：慢指针路程为s = a + m，m 为慢指针环内路程；快指针路程为2s，2s = a + n，n为快指针环内路程
    其中 m = i * b + x，n = j * b + x，x为距离起始点的距离，i，j都为正整数并且j > i
    2s - s = s = a + n - a - m = n - m ; s = n - m =  j * b + x - i * b + x = （j - i）* b 
    a + i * b + x = （j - i）* b 
    a + x = j * b
    a = j * b - x = (k + 1) b - x = k * b + b - x 
  */

  let slowP = head;
  let fastP = head;

  while (fastP !== null && fastP.next !== null) {
    slowP = slowP.next; // 慢指针走一步
    fastP = fastP.next.next; // 快指针走两步

    if (slowP === fastP) {
      return true; // 相遇，有环
    }
  }

  return false; // fastP 或 fastP.next 为空，说明无环
}

console.log(hasCycle(head));
