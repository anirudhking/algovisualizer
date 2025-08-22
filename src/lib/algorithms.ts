import type { Algorithms } from './types';

export const ALGORITHMS: Algorithms = {
  'bubble-sort': {
    name: 'Bubble Sort',
    topic: 'Sorting',
    description: 'A simple sorting algorithm that repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.',
    code: {
      javascript: `function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`,
      c: `void bubbleSort(int arr[], int n) {
  int i, j, temp;
  for (i = 0; i < n - 1; i++) {
    for (j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
}`,
      cpp: `void bubbleSort(int arr[], int n) {
  for (int i = 0; i < n - 1; i++) {
    for (int j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        swap(arr[j], arr[j + 1]);
      }
    }
  }
}`
    },
    steps: (() => {
      const arr = [8, 3, 5, 1, 9];
      const steps = [];
      let arrayState = [...arr];

      steps.push({
        line: 1,
        description: 'Initial array.',
        arrayState: [...arrayState],
        highlights: {}
      });

      let n = arrayState.length;
      for (let i = 0; i < n - 1; i++) {
        steps.push({
          line: 3,
          description: `Outer loop iteration ${i + 1}. The largest unsorted element will bubble up to the end.`,
          arrayState: [...arrayState],
          highlights: { sorted: Array.from({length: i}, (_, k) => n - 1 - k)}
        });
        for (let j = 0; j < n - i - 1; j++) {
          steps.push({
            line: 5,
            description: `Comparing elements at index ${j} (${arrayState[j]}) and ${j + 1} (${arrayState[j+1]}).`,
            arrayState: [...arrayState],
            highlights: { compared: [j, j + 1], sorted: Array.from({length: i}, (_, k) => n - 1 - k) }
          });
          if (arrayState[j] > arrayState[j + 1]) {
            steps.push({
              line: 6,
              description: `Swapping ${arrayState[j]} and ${arrayState[j + 1]}.`,
              arrayState: [...arrayState],
              highlights: { swapped: [j, j + 1], sorted: Array.from({length: i}, (_, k) => n - 1 - k) }
            });
            [arrayState[j], arrayState[j + 1]] = [arrayState[j + 1], arrayState[j]];
            steps.push({
              line: 6,
              description: 'Array after swap.',
              arrayState: [...arrayState],
              highlights: { swapped: [j, j + 1], sorted: Array.from({length: i}, (_, k) => n - 1 - k) }
            });
          }
        }
      }
       steps.push({
        line: 9,
        description: 'Array is now fully sorted.',
        arrayState: [...arrayState],
        highlights: { sorted: Array.from({length: n}, (_, k) => k) }
      });
      return steps;
    })(),
  },
  'linear-search': {
    name: 'Linear Search',
    topic: 'Searching',
    description: 'A simple search algorithm that finds the position of a target value within a list by checking each element sequentially.',
    code: {
      javascript: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}`,
      c: `int linearSearch(int arr[], int n, int target) {
  for (int i = 0; i < n; i++) {
    if (arr[i] == target) {
      return i;
    }
  }
  return -1;
}`,
      cpp: `int linearSearch(int arr[], int n, int target) {
  for (int i = 0; i < n; i++) {
    if (arr[i] == target) {
      return i;
    }
  }
  return -1;
}`
    },
    steps: (() => {
      const arr = [2, 7, 1, 5, 9];
      const target = 5;
      const steps = [];
      let arrayState = [...arr];
      
      steps.push({
        line: 1,
        description: `Starting linear search for target ${target}.`,
        arrayState: [...arrayState],
        highlights: {}
      });

      for (let i = 0; i < arr.length; i++) {
        steps.push({
          line: 2,
          description: `Checking element at index ${i}.`,
          arrayState: [...arrayState],
          highlights: { compared: [i] }
        });
        steps.push({
          line: 3,
          description: `Is ${arr[i]} equal to ${target}?`,
          arrayState: [...arrayState],
          highlights: { compared: [i] }
        });
        if (arr[i] === target) {
          steps.push({
            line: 4,
            description: `Target found at index ${i}.`,
            arrayState: [...arrayState],
            highlights: { found: i }
          });
          return steps;
        }
      }
      
      steps.push({
        line: 7,
        description: 'Target not found in the array.',
        arrayState: [...arrayState],
        highlights: {}
      });

      return steps;
    })()
  },
  'reverse-linked-list': {
    name: 'Reverse Linked List',
    topic: 'Linked Lists',
    description: 'Reverses a singly linked list by iterating through the list and changing the direction of the pointers.',
    code: {
      javascript: `function reverseList(head) {
  let prev = null;
  let current = head;
  let next = null;
  while (current !== null) {
    next = current.next;
    current.next = prev;
    prev = current;
    current = next;
  }
  return prev;
}`,
      c: `struct Node* reverseList(struct Node* head) {
  struct Node* prev = NULL;
  struct Node* current = head;
  struct Node* next = NULL;
  while (current != NULL) {
    next = current->next;
    current->next = prev;
    prev = current;
    current = next;
  }
  return prev;
}`,
      cpp: `Node* reverseList(Node* head) {
  Node *prev = nullptr;
  Node *current = head;
  Node *next = nullptr;
  while (current != nullptr) {
    next = current->next;
    current->next = prev;
    prev = current;
    current = next;
  }
  return prev;
}`
    },
    steps: (() => {
      const initialList = [
        { value: 'A', next: 1 },
        { value: 'B', next: 2 },
        { value: 'C', next: 3 },
        { value: 'D', next: null },
      ];
      
      const steps = [];
      let listState = JSON.parse(JSON.stringify(initialList));
      let prevIdx = null;
      let currentIdx = 0;
      let nextIdx = null;

      // Initial state
      steps.push({ 
        line: 1, 
        description: 'Initial state of the linked list.', 
        listState: JSON.parse(JSON.stringify(listState)), 
        highlights: { head: 0, prev: prevIdx, current: currentIdx, next: nextIdx } 
      });
      
      // Setup pointers
      steps.push({ line: 2, description: 'Initialize `prev` to null.', listState: JSON.parse(JSON.stringify(listState)), highlights: { head: 0, prev: null } });
      steps.push({ line: 3, description: 'Initialize `current` to `head`.', listState: JSON.parse(JSON.stringify(listState)), highlights: { head: 0, prev: null, current: 0 } });
      
      while (currentIdx !== null) {
        steps.push({ 
          line: 5, 
          description: `Start of while loop. \`current\` is not null.`, 
          listState: JSON.parse(JSON.stringify(listState)), 
          highlights: { head: listState.findIndex(n => n.value === initialList[prevIdx as any]?.value) ?? 0, current: currentIdx, prev: prevIdx } 
        });
        
        nextIdx = listState[currentIdx].next;
        steps.push({ 
          line: 6, 
          description: 'Store the `next` node.', 
          listState: JSON.parse(JSON.stringify(listState)), 
          highlights: { current: currentIdx, prev: prevIdx, next: nextIdx } 
        });

        listState[currentIdx].next = prevIdx;
        steps.push({ 
          line: 7, 
          description: 'Reverse the pointer of the `current` node to `prev`.', 
          listState: JSON.parse(JSON.stringify(listState)), 
          highlights: { current: currentIdx, prev: prevIdx, next: nextIdx } 
        });

        prevIdx = currentIdx;
        steps.push({ 
          line: 8, 
          description: 'Move `prev` to `current`.', 
          listState: JSON.parse(JSON.stringify(listState)), 
          highlights: { current: currentIdx, prev: prevIdx, next: nextIdx } 
        });

        currentIdx = nextIdx;
        steps.push({ 
          line: 9, 
          description: 'Move `current` to the stored `next` node.', 
          listState: JSON.parse(JSON.stringify(listState)), 
          highlights: { prev: prevIdx, current: currentIdx, next: (currentIdx !== null ? listState[currentIdx].next : null) } 
        });
      }

      steps.push({ 
        line: 5, 
        description: '`current` is now null, loop terminates.', 
        listState: JSON.parse(JSON.stringify(listState)), 
        highlights: { head: prevIdx, prev: prevIdx, current: null } 
      });
      
      steps.push({ 
        line: 11, 
        description: 'Return `prev`, which is the new head of the reversed list.', 
        listState: JSON.parse(JSON.stringify(listState)), 
        highlights: { head: prevIdx } 
      });

      return steps;
    })(),
  }
};
