// class ListNode {
//   val: number;
//   next: ListNode | null;
//   constructor(val?: number, next?: ListNode | null) {
//     this.val = val === undefined ? 0 : val;
//     this.next = next === undefined ? null : next;
//   }
// }

// const newList = new ListNode(7);
// let copyList = newList;
// copyList.next = new ListNode(6);
// copyList = copyList.next;
// copyList.next = new ListNode(8);
// copyList = copyList.next;
// copyList.next = new ListNode(2);

// // function insertionSortList(head: ListNode | null): ListNode | null {
// //   console.log(head);
// //   return null;
// // }

// // insertionSortList(newList);

// export function insertionSortList(head: ListNode | null): ListNode | null {
//   if (!head || !head.next) {
//     return head;
//   }

//   const dummy = new ListNode(0, head);
//   let pre: ListNode = head;
//   let cur: ListNode | null = head.next;

//   while (cur !== null) {
//     if (pre.val <= cur.val) {
//       pre = cur;
//       cur = cur.next;
//       continue;
//     }

//     let p: ListNode = dummy;
//     while (p.next !== null && p.next.val <= cur.val) {
//       p = p.next;
//     }

//     pre.next = cur.next;
//     cur.next = p.next;
//     p.next = cur;

//     cur = pre.next;
//   }

//   return dummy.next;
// }
