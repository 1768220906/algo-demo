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

// 快慢指针
// function detectCycle(head: ListNode | null): ListNode | null {
//   /*
//     慢指针的速度为v，快指针的速度为2v，环外长度为a，环长度为b，
//     快慢指针相遇：慢指针路程为s = a + m，m 为慢指针环内路程；快指针路程为2s，2s = a + n，n为快指针环内路程
//     其中 m = i * b + x，n = j * b + x，x为距离起始点的距离，i，j都为正整数并且j > i
//     2s - s = s = a + n - a - m = n - m ; s = n - m =  j * b + x - i * b + x = （j - i）* b
//     a + i * b + x = （j - i）* b
//     a + x = j * b
//     a = j * b - x = (k + 1) b - x = k * b + b - x
//     b - x 为剩下的路程，由此可知 将快指针放到入口速度变为v继续移动，一定会在环入口相遇
//   */

//   if (!head) return null;

//   let slow = head;
//   let fast = head;

//   // 先找相遇点
//   while (fast && fast.next) {
//     slow = slow.next;
//     fast = fast.next.next;
//     if (slow === fast) break;
//   }

//   // 没有环
//   if (!fast || !fast.next) return null;

//   // 找环入口
//   slow = head;
//   while (slow !== fast) {
//     slow = slow.next;
//     fast = fast.next;
//   }

//   return slow;
// }

// hash表
function detectCycle(head: ListNode | null): ListNode | null {
  if (!head) return null;
  const hash = new Set();
  let curr = head;
  while (!hash.has(curr)) {
    if (curr.next === null) {
      return null;
    }

    hash.add(curr);
    curr = curr.next;
  }

  return curr;
}

console.log(detectCycle(head).val);
