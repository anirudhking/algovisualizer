import type { Algorithm, Step } from './types';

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
    description: 'Builds the final sorted array one item at a time. It is less efficient on large lists than more advanced algorithms like quicksort.',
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
    name: 'Selection Sort',
    topic: 'Sorting',
    description: 'An in-place comparison sorting algorithm that divides the list into a sorted and an unsorted sublist.',
    code: {
      javascript: `function selectionSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIdx]) {
        minIdx = j;
      }
    }
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
  }
  return arr;
}`,
      c: `void selectionSort(int arr[], int n) {
  int i, j, min_idx, temp;
  for (i = 0; i < n - 1; i++) {
    min_idx = i;
    for (j = i + 1; j < n; j++) {
      if (arr[j] < arr[min_idx])
        min_idx = j;
    }
    temp = arr[min_idx];
    arr[min_idx] = arr[i];
    arr[i] = temp;
  }
}`,
      cpp: `void selectionSort(int arr[], int n) {
  int i, j, min_idx;
  for (i = 0; i < n - 1; i++) {
    min_idx = i;
    for (j = i + 1; j < n; j++) {
      if (arr[j] < arr[min_idx])
        min_idx = j;
    }
    swap(arr[min_idx], arr[i]);
  }
}`
    }
  },
  {
    name: 'Merge Sort',
    topic: 'Sorting',
    description: 'An efficient, stable, comparison-based sorting algorithm. Most implementations produce a stable sort, which means that the order of equal elements is the same in the input and output.',
    code: {
        javascript: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}
function merge(left, right) {
  let resultArray = [], leftIndex = 0, rightIndex = 0;
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] < right[rightIndex]) {
      resultArray.push(left[leftIndex]);
      leftIndex++;
    } else {
      resultArray.push(right[rightIndex]);
      rightIndex++;
    }
  }
  return resultArray
    .concat(left.slice(leftIndex))
    .concat(right.slice(rightIndex));
}`,
        c: `// Not implemented due to complexity of visualization`,
        cpp: `// Not implemented due to complexity of visualization`,
    }
  },
  {
    name: 'Quick Sort',
    topic: 'Sorting',
    description: 'An efficient, in-place, unstable, and comparison-based sorting algorithm.',
    code: {
        javascript: `function quickSort(arr, low, high) {
  if (low < high) {
    let pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
}
function partition(arr, low, high) {
  let pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}`,
        c: `// Not implemented due to complexity of visualization`,
        cpp: `// Not implemented due to complexity of visualization`,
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

function getSelectionSortSteps(arr: number[]): Step[] {
    const steps: Step[] = [];
    const array = [...arr];
    const n = array.length;

    steps.push({
        line: 1,
        description: 'Initial array.',
        arrayState: [...array],
        highlights: {},
    });

    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        steps.push({
            line: 4,
            description: `Outer loop iteration ${i + 1}. Assume minimum is at index ${i} (${array[i]}).`,
            arrayState: [...array],
            highlights: { currentIndex: i, sorted: Array.from({ length: i }, (_, k) => k) },
        });

        for (let j = i + 1; j < n; j++) {
            steps.push({
                line: 6,
                description: `Comparing current minimum ${array[minIdx]} with element at index ${j} (${array[j]}).`,
                arrayState: [...array],
                highlights: { currentIndex: minIdx, compared: [j], sorted: Array.from({ length: i }, (_, k) => k) },
            });
            if (array[j] < array[minIdx]) {
                const oldMinIdx = minIdx;
                minIdx = j;
                steps.push({
                    line: 7,
                    description: `Found new minimum: ${array[minIdx]}. Updating minimum index to ${minIdx}.`,
                    arrayState: [...array],
                    highlights: { currentIndex: minIdx, compared: [oldMinIdx], sorted: Array.from({ length: i }, (_, k) => k) },
                });
            }
        }

        if (minIdx !== i) {
            steps.push({
                line: 10,
                description: `Swapping minimum element ${array[minIdx]} with element at start of unsorted part ${array[i]}.`,
                arrayState: [...array],
                highlights: { swapped: [i, minIdx], sorted: Array.from({ length: i }, (_, k) => k) },
            });
            [array[i], array[minIdx]] = [array[minIdx], array[i]];
            steps.push({
                line: 10,
                description: 'Array after swap.',
                arrayState: [...array],
                highlights: { swapped: [i, minIdx], sorted: Array.from({ length: i + 1 }, (_, k) => k) },
            });
        } else {
             steps.push({
                line: 10,
                description: `Element ${array[i]} is already in its correct sorted position.`,
                arrayState: [...array],
                highlights: { sorted: Array.from({ length: i + 1 }, (_, k) => k) },
            });
        }
    }
    
    steps.push({
        line: 12,
        description: 'Array is now fully sorted.',
        arrayState: [...array],
        highlights: { sorted: Array.from({ length: n }, (_, k) => k) },
    });

    return steps;
}

function getMergeSortSteps(arr: number[]): Step[] {
    const steps: Step[] = [];

    function merge(arr: number[], l: number, m: number, r: number) {
        let n1 = m - l + 1;
        let n2 = r - m;

        let L = new Array(n1);
        let R = new Array(n2);

        for (let i = 0; i < n1; i++) L[i] = arr[l + i];
        for (let j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

        let i = 0;
        let j = 0;
        let k = l;

        steps.push({
            line: 10,
            description: `Merging subarrays: [${L.join(', ')}] and [${R.join(', ')}].`,
            arrayState: [...arr],
            highlights: { range: [l, r] }
        });

        while (i < n1 && j < n2) {
            steps.push({ line: 11, description: `Comparing ${L[i]} and ${R[j]}.`, arrayState: [...arr], highlights: { range: [l, r], compared: [l + i, m + 1 + j] } });
            if (L[i] <= R[j]) {
                arr[k] = L[i];
                i++;
            } else {
                arr[k] = R[j];
                j++;
            }
            steps.push({ line: 12, description: `Placing smaller element into the main array.`, arrayState: [...arr], highlights: { range: [l, r], found: k } });
            k++;
        }

        while (i < n1) {
            arr[k] = L[i];
            steps.push({ line: 20, description: `Copying remaining element from left subarray.`, arrayState: [...arr], highlights: { range: [l, r], found: k } });
            i++;
            k++;
        }

        while (j < n2) {
            arr[k] = R[j];
            steps.push({ line: 21, description: `Copying remaining element from right subarray.`, arrayState: [...arr], highlights: { range: [l, r], found: k } });
            j++;
            k++;
        }
    }

    function sort(arr: number[], l: number, r: number) {
        if (l >= r) {
            return;
        }
        let m = l + Math.floor((r - l) / 2);
        steps.push({ line: 3, description: `Splitting array into two halves. Midpoint is at index ${m}.`, arrayState: [...arr], highlights: { pivot: m, range: [l, r] } });
        sort(arr, l, m);
        sort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
    
    const array = [...arr];
    steps.push({ line: 1, description: 'Initial array.', arrayState: [...array], highlights: {} });
    sort(array, 0, array.length - 1);
    steps.push({ line: 7, description: 'Array is sorted.', arrayState: [...array], highlights: { sorted: array.map((_, i) => i) } });
    return steps;
}

function getQuickSortSteps(arr: number[]): Step[] {
    const steps: Step[] = [];
    const array = [...arr];

    function partition(low: number, high: number) {
        const pivot = array[high];
        let i = low - 1;
        steps.push({
            line: 9,
            description: `Choosing pivot ${pivot} (at index ${high}). Partitioning from index ${low} to ${high}.`,
            arrayState: [...array],
            highlights: { pivot: high, range: [low, high] }
        });

        for (let j = low; j < high; j++) {
            steps.push({
                line: 11,
                description: `Comparing element ${array[j]} with pivot ${pivot}.`,
                arrayState: [...array],
                highlights: { pivot: high, compared: [j], currentIndex: i+1, range: [low, high] }
            });
            if (array[j] < pivot) {
                i++;
                steps.push({
                    line: 13,
                    description: `Element ${array[j]} is smaller than pivot. Swapping with element at swap index ${i} (${array[i]}).`,
                    arrayState: [...array],
                    highlights: { pivot: high, swapped: [i, j], currentIndex: i, range: [low, high] }
                });
                [array[i], array[j]] = [array[j], array[i]];
                 steps.push({
                    line: 13,
                    description: 'Array after swap.',
                    arrayState: [...array],
                    highlights: { pivot: high, swapped: [i, j], currentIndex: i, range: [low, high] }
                });
            }
        }
        steps.push({
            line: 17,
            description: `Placing pivot in its final sorted position. Swapping pivot ${array[high]} with element ${array[i + 1]}.`,
            arrayState: [...array],
            highlights: { pivot: high, swapped: [i + 1, high], range: [low, high] }
        });
        [array[i + 1], array[high]] = [array[high], array[i + 1]];
        steps.push({
            line: 17,
            description: 'Array after pivot placement.',
            arrayState: [...array],
            highlights: { sorted: [i+1], range: [low, high] }
        });
        return i + 1;
    }

    function quickSort(low: number, high: number) {
        if (low < high) {
            steps.push({
                line: 2,
                description: `Recursively calling Quick Sort for subarray from index ${low} to ${high}.`,
                arrayState: [...array],
                highlights: { range: [low, high] }
            });
            const pi = partition(low, high);
            steps.push({
                line: 4,
                description: `Pivot placed at ${pi}. Now sorting left part.`,
                arrayState: [...array],
                highlights: { sorted: [pi] }
            });
            quickSort(low, pi - 1);
             steps.push({
                line: 5,
                description: `Left part sorted. Now sorting right part.`,
                arrayState: [...array],
                highlights: { sorted: [pi] }
            });
            quickSort(pi + 1, high);
        }
    }

    steps.push({ line: 1, description: 'Initial array.', arrayState: [...array], highlights: {} });
    quickSort(0, array.length - 1);
    steps.push({ line: 1, description: 'Array is sorted.', arrayState: [...array], highlights: { sorted: array.map((_, i) => i) } });
    return steps;
}

function getLinearSearchSteps(arr: number[], target?: number): Step[] {
  const finalTarget = target ?? arr[Math.floor(arr.length / 2)] ?? arr[arr.length - 1];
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
    const finalTarget = target ?? sortedArr[Math.floor(sortedArr.length / 2)] ?? sortedArr[sortedArr.length - 1];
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
            description: `Searching in range [${left}, ${right}].`,
            arrayState: [...sortedArr],
            highlights: { left, right, range: [left, right] }
        });
        
        let mid = Math.floor((left + right) / 2);
        steps.push({
            line: 5,
            description: `Calculating middle index: mid = floor((${left} + ${right}) / 2) = ${mid}.`,
            arrayState: [...sortedArr],
            highlights: { left, right, pivot: mid, range: [left, right] }
        });
        
        steps.push({
            line: 6,
            description: `Comparing target ${finalTarget} with element at mid, which is ${sortedArr[mid]}.`,
            arrayState: [...sortedArr],
            highlights: { left, right, pivot: mid, compared: [mid], range: [left, right] }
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
                highlights: { left, right, pivot: mid, range: [left, right] }
            });
            left = mid + 1;
             steps.push({
                line: 10,
                description: `New search range is from index ${left} to ${right}.`,
                arrayState: [...sortedArr],
                highlights: { left, right, pivot: mid, range: [left, right] }
            });
        } else {
            steps.push({
                line: 12,
                description: `${sortedArr[mid]} > ${finalTarget}. Target must be in the left half. Updating right boundary.`,
                arrayState: [...sortedArr],
                highlights: { left, right, pivot: mid, range: [left, right] }
            });
            right = mid - 1;
             steps.push({
                line: 13,
                description: `New search range is from index ${left} to ${right}.`,
                arrayState: [...sortedArr],
                highlights: { left, right, pivot: mid, range: [left, right] }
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
    let prevIdx: number | null = null;
    let currentIdx: number | null = 0;
    let nextIdx: number | null = null;
    let head = 0;

    // Initial state
    steps.push({ 
      line: 1, 
      description: 'Initial state of the linked list.', 
      listState: JSON.parse(JSON.stringify(listState)), 
      highlights: { head: 0 } 
    });
    
    // Setup pointers
    steps.push({ line: 2, description: 'Initialize `prev` to null.', listState: JSON.parse(JSON.stringify(listState)), highlights: { head: 0, prev: null } });
    steps.push({ line: 3, description: 'Initialize `current` to `head`.', listState: JSON.parse(JSON.stringify(listState)), highlights: { head: 0, prev: null, current: 0 } });
    

    while (currentIdx !== null) {
      steps.push({ 
        line: 5, 
        description: `Start of while loop. \`current\` is not null (${listState[currentIdx].value}).`, 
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
        description: `Reverse the pointer of the \`current\` node (${listState[currentIdx].value}) to point to \`prev\`.`, 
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
        highlights: { head, prev: prevIdx, current: currentIdx } 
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
  const defaultArray = [8, 3, 5, 1, 9, 4, 6, 2, 7];

  switch (name) {
    case 'Bubble Sort':
      steps = getBubbleSortSteps(arrayInput || defaultArray);
      break;
    case 'Insertion Sort':
      steps = getInsertionSortSteps(arrayInput || defaultArray);
      break;
    case 'Selection Sort':
        steps = getSelectionSortSteps(arrayInput || defaultArray);
        break;
    case 'Merge Sort':
        steps = getMergeSortSteps(arrayInput || defaultArray);
        break;
    case 'Quick Sort':
        steps = getQuickSortSteps(arrayInput || defaultArray);
        break;
    case 'Linear Search':
      steps = getLinearSearchSteps(arrayInput || [2, 7, 1, 5, 9, 8, 3, 6, 4], 9);
      break;
    case 'Binary Search':
       const sortedInput = (arrayInput || [1, 2, 3, 4, 5, 6, 7, 8, 9]).sort((a,b)=>a-b);
      steps = getBinarySearchSteps(sortedInput, sortedInput[6] || 7);
      break;
    case 'Reverse Linked List':
      steps = getReverseLinkedListSteps();
      break;
    default:
      steps = [];
  }

  return { ...metadata, steps };
}
