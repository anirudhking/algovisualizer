import type { Algorithms, Algorithm, Step } from './types';

const ALGORITHMS_METADATA: Omit<Algorithm, 'steps'>[] = [
  {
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
  },
   {
    name: 'Insertion Sort',
    topic: 'Sorting',
    description: 'Builds the final sorted array one item at a time. It is much less efficient on large lists than more advanced algorithms such as quicksort, heapsort, or merge sort.',
    code: {
      javascript: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
  }
  return arr;
}`,
      c: `void insertionSort(int arr[], int n) {
  int i, key, j;
  for (i = 1; i < n; i++) {
    key = arr[i];
    j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
  }
}`,
      cpp: `void insertionSort(int arr[], int n) {
  int i, key, j;
  for (i = 1; i < n; i++) {
    key = arr[i];
    j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
  }
}`
    }
  },
  {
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
  },
    {
    name: 'Binary Search',
    topic: 'Searching',
    description: 'A fast search algorithm that finds the position of a target value within a sorted array. It compares the target value to the middle element of the array.',
    code: {
      javascript: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  while (left <= right) {
    let mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}`,
      c: `int binarySearch(int arr[], int l, int r, int x) {
  while (l <= r) {
    int m = l + (r - l) / 2;
    if (arr[m] == x)
      return m;
    if (arr[m] < x)
      l = m + 1;
    else
      r = m - 1;
  }
  return -1;
}`,
      cpp: `int binarySearch(int arr[], int l, int r, int x) {
  while (l <= r) {
    int m = l + (r - l) / 2;
    if (arr[m] == x)
      return m;
    if (arr[m] < x)
      l = m + 1;
    else
      r = m - 1;
  }
  return -1;
}`
    }
  },
  {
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
  }
];


// Step generation functions
function getBubbleSortSteps(arr: number[]): Step[] {
  const steps: Step[] = [];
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
}

function getInsertionSortSteps(arr: number[]): Step[] {
  const steps: Step[] = [];
  let arrayState = [...arr];
  let n = arrayState.length;

  steps.push({
    line: 1,
    description: 'Initial array.',
    arrayState: [...arrayState],
    highlights: {}
  });

  for (let i = 1; i < n; i++) {
    let key = arrayState[i];
    let j = i - 1;
    steps.push({
      line: 3,
      description: `Select element ${key} as the key to be inserted into the sorted portion.`,
      arrayState: [...arrayState],
      highlights: { currentIndex: i, sorted: Array.from({length: i}, (_, k) => k) }
    });

    steps.push({
      line: 5,
      description: `Start comparing ${key} with elements in the sorted portion (left of index ${i}).`,
      arrayState: [...arrayState],
      highlights: { currentIndex: i, compared: [j], sorted: Array.from({length: i}, (_, k) => k) }
    });

    while (j >= 0 && arrayState[j] > key) {
      steps.push({
        line: 6,
        description: `${arrayState[j]} > ${key}. Shifting ${arrayState[j]} to the right.`,
        arrayState: [...arrayState],
        highlights: { currentIndex: i, swapped: [j, j + 1], sorted: Array.from({length: i}, (_, k) => k) }
      });
      arrayState[j + 1] = arrayState[j];
      steps.push({
        line: 6,
        description: 'Array after shift.',
        arrayState: [...arrayState],
        highlights: { currentIndex: i, swapped: [j, j + 1], sorted: Array.from({length: i}, (_, k) => k) }
      });
      j = j - 1;
      steps.push({
        line: 7,
        description: `Moving to the next element on the left. j is now ${j}.`,
        arrayState: [...arrayState],
        highlights: { currentIndex: i, compared: [j], sorted: Array.from({length: i}, (_, k) => k) }
      });
    }
    
    steps.push({
      line: 9,
      description: `Found correct position for ${key}. Inserting it at index ${j + 1}.`,
      arrayState: [...arrayState],
      highlights: { currentIndex: i, found: j + 1, sorted: Array.from({length: i}, (_, k) => k) }
    });
    arrayState[j + 1] = key;
    steps.push({
      line: 9,
      description: 'Array after insertion.',
      arrayState: [...arrayState],
      highlights: { found: j + 1, sorted: Array.from({length: i + 1}, (_, k) => k) }
    });
  }

  steps.push({
    line: 11,
    description: 'Array is now fully sorted.',
    arrayState: [...arrayState],
    highlights: { sorted: Array.from({length: n}, (_, k) => k) }
  });

  return steps;
}


function getLinearSearchSteps(arr: number[], target?: number): Step[] {
  const finalTarget = target ?? arr[Math.floor(arr.length / 2) + 1] ?? arr[arr.length - 1];
  const steps: Step[] = [];
  let arrayState = [...arr];
  
  steps.push({
    line: 1,
    description: `Starting linear search for target ${finalTarget}.`,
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
      description: `Is ${arr[i]} equal to ${finalTarget}?`,
      arrayState: [...arrayState],
      highlights: { compared: [i] }
    });
    if (arr[i] === finalTarget) {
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
}

function getBinarySearchSteps(arr: number[], target?: number): Step[] {
    const sortedArr = [...arr].sort((a,b) => a-b);
    const finalTarget = target ?? sortedArr[Math.floor(sortedArr.length / 2) + 1] ?? sortedArr[sortedArr.length - 1];
    const steps: Step[] = [];

    steps.push({
        line: 1,
        description: `Starting binary search for target ${finalTarget} in a sorted array.`,
        arrayState: [...sortedArr],
        highlights: { left: 0, right: sortedArr.length - 1 }
    });
    
    let left = 0;
    let right = sortedArr.length - 1;

    while (left <= right) {
        steps.push({
            line: 4,
            description: 'Loop condition `left <= right` is true.',
            arrayState: [...sortedArr],
            highlights: { left, right }
        });
        
        let mid = Math.floor((left + right) / 2);
        steps.push({
            line: 5,
            description: `Calculating middle index: mid = floor((${left} + ${right}) / 2) = ${mid}.`,
            arrayState: [...sortedArr],
            highlights: { left, right, pivot: mid }
        });
        
        steps.push({
            line: 6,
            description: `Comparing target ${finalTarget} with element at mid, which is ${sortedArr[mid]}.`,
            arrayState: [...sortedArr],
            highlights: { left, right, pivot: mid, compared: [mid] }
        });

        if (sortedArr[mid] === finalTarget) {
            steps.push({
                line: 7,
                description: `Target found at index ${mid}.`,
                arrayState: [...sortedArr],
                highlights: { found: mid }
            });
            return steps;
        } else if (sortedArr[mid] < finalTarget) {
            steps.push({
                line: 9,
                description: `${sortedArr[mid]} < ${finalTarget}. Target must be in the right half. Updating left boundary.`,
                arrayState: [...sortedArr],
                highlights: { left, right, pivot: mid }
            });
            left = mid + 1;
             steps.push({
                line: 10,
                description: `New search range is from index ${left} to ${right}.`,
                arrayState: [...sortedArr],
                highlights: { left, right, pivot: mid }
            });
        } else {
            steps.push({
                line: 12,
                description: `${sortedArr[mid]} > ${finalTarget}. Target must be in the left half. Updating right boundary.`,
                arrayState: [...sortedArr],
                highlights: { left, right, pivot: mid }
            });
            right = mid - 1;
             steps.push({
                line: 13,
                description: `New search range is from index ${left} to ${right}.`,
                arrayState: [...sortedArr],
                highlights: { left, right, pivot: mid }
            });
        }
    }

    steps.push({
        line: 16,
        description: 'Target not found. `left > right`, loop terminates.',
        arrayState: [...sortedArr],
        highlights: { left, right }
    });

    return steps;
}


function getReverseLinkedListSteps(): Step[] {
    const initialList = [
      { value: 'A', next: 1 },
      { value: 'B', next: 2 },
      { value: 'C', next: 3 },
      { value: 'D', next: null },
    ];
    
    const steps: Step[] = [];
    let listState = JSON.parse(JSON.stringify(initialList));
    let prevIdx = null;
    let currentIdx: number | null = 0;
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
    
    let head = 0;

    while (currentIdx !== null) {
      steps.push({ 
        line: 5, 
        description: `Start of while loop. \`current\` is not null.`, 
        listState: JSON.parse(JSON.stringify(listState)), 
        highlights: { head, current: currentIdx, prev: prevIdx } 
      });
      
      nextIdx = listState[currentIdx].next;
      steps.push({ 
        line: 6, 
        description: 'Store the `next` node.', 
        listState: JSON.parse(JSON.stringify(listState)), 
        highlights: { head, current: currentIdx, prev: prevIdx, next: nextIdx } 
      });

      listState[currentIdx].next = prevIdx;
      steps.push({ 
        line: 7, 
        description: 'Reverse the pointer of the `current` node to `prev`.', 
        listState: JSON.parse(JSON.stringify(listState)), 
        highlights: { head, current: currentIdx, prev: prevIdx, next: nextIdx } 
      });

      prevIdx = currentIdx;
      steps.push({ 
        line: 8, 
        description: 'Move `prev` to `current`.', 
        listState: JSON.parse(JSON.stringify(listState)), 
        highlights: { head, current: currentIdx, prev: prevIdx, next: nextIdx } 
      });

      currentIdx = nextIdx;
      head = prevIdx; // new head is the previous node
      steps.push({ 
        line: 9, 
        description: 'Move `current` to the stored `next` node.', 
        listState: JSON.parse(JSON.stringify(listState)), 
        highlights: { head, prev: prevIdx, current: currentIdx, next: (currentIdx !== null ? listState[currentIdx].next : null) } 
      });
    }

    steps.push({ 
      line: 5, 
      description: '`current` is now null, loop terminates.', 
      listState: JSON.parse(JSON.stringify(listState)), 
      highlights: { head, prev: prevIdx, current: null } 
    });
    
    steps.push({ 
      line: 11, 
      description: 'Return `prev`, which is the new head of the reversed list.', 
      listState: JSON.parse(JSON.stringify(listState)), 
      highlights: { head: prevIdx } 
    });

    return steps;
}


export function getAlgorithmData(name: string, arrayInput?: number[]): Algorithm | undefined {
  const metadata = ALGORITHMS_METADATA.find(algo => algo.name === name);
  if (!metadata) return undefined;

  let steps: Step[];
  switch (name) {
    case 'Bubble Sort':
      steps = getBubbleSortSteps(arrayInput || [8, 3, 5, 1, 9]);
      break;
    case 'Insertion Sort':
      steps = getInsertionSortSteps(arrayInput || [8, 3, 5, 1, 9]);
      break;
    case 'Linear Search':
      steps = getLinearSearchSteps(arrayInput || [2, 7, 1, 5, 9], 5);
      break;
    case 'Binary Search':
      steps = getBinarySearchSteps(arrayInput || [1, 2, 5, 7, 9], 5);
      break;
    case 'Reverse Linked List':
      steps = getReverseLinkedListSteps();
      break;
    default:
      steps = [];
  }

  return { ...metadata, steps };
}
