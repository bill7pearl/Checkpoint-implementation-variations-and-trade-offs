/**

 * Fixed-size Queue using a Circular Buffer approach.

 * Optimization: Uses head and tail pointers to avoid O(n) shifts.

 */

class ArrayQueue {

    constructor(size) {

        this.capacity = size;

        this.queue = new Array(size);

        this.head = 0;

        this.tail = 0;

        this.count = 0;

    }



    // Add element: O(1)

    enqueue(element) {

        if (this.count === this.capacity) {

            throw new Error("Queue Overflow: The queue is full.");

        }

        this.queue[this.tail] = element;

        // Circular increment using modulo

        this.tail = (this.tail + 1) % this.capacity;

        this.count++;

    }



    // Remove element: O(1)

    dequeue() {

        if (this.isEmpty()) {

            throw new Error("Queue Underflow: Cannot dequeue from empty queue.");

        }

        const element = this.queue[this.head];

        this.queue[this.head] = null; // Garbage collection hint

        this.head = (this.head + 1) % this.capacity;

        this.count--;

        return element;

    }



    peek() {

        if (this.isEmpty()) return null;

        return this.queue[this.head];

    }



    isEmpty() {

        return this.count === 0;

    }

}

class Node {

    constructor(value) {

        this.value = value;

        this.next = null;

    }

}



class LinkedQueue {

    constructor() {

        this.head = null;

        this.tail = null;

        this.size = 0;

    }



    // Add to tail: O(1)

    enqueue(element) {

        const newNode = new Node(element);

        if (this.isEmpty()) {

            this.head = this.tail = newNode;

        } else {

            this.tail.next = newNode;

            this.tail = newNode;

        }

        this.size++;

    }



    // Remove from head: O(1)

    dequeue() {

        if (this.isEmpty()) {

            throw new Error("Queue Underflow");

        }

        const value = this.head.value;

        this.head = this.head.next;

        this.size--;

        

        if (this.isEmpty()) {

            this.tail = null;

        }

        return value;

    }



    peek() {

        return this.isEmpty() ? null : this.head.value;

    }



    isEmpty() {

        return this.size === 0;

    }

}

class MinHeapPriorityQueue {

    constructor() {

        this.heap = [];

    }



    // Bubble up to maintain heap property: O(log n)

    insert(element) {

        this.heap.push(element);

        this.bubbleUp(this.heap.length - 1);

    }



    bubbleUp(index) {

        while (index > 0) {

            let parentIndex = Math.floor((index - 1) / 2);

            if (this.heap[index] >= this.heap[parentIndex]) break;

            [this.heap[index], this.heap[parentIndex]] = [this.heap[parentIndex], this.heap[index]];

            index = parentIndex;

        }

    }



    // Remove root and bubble down: O(log n)

    extractMin() {

        if (this.isEmpty()) throw new Error("Priority Queue Underflow");

        const min = this.heap[0];

        const last = this.heap.pop();

        

        if (this.heap.length > 0) {

            this.heap[0] = last;

            this.bubbleDown(0);

        }

        return min;

    }



    bubbleDown(index) {

        while (true) {

            let smallest = index;

            let left = 2 * index + 1;

            let right = 2 * index + 2;



            if (left < this.heap.length && this.heap[left] < this.heap[smallest]) smallest = left;

            if (right < this.heap.length && this.heap[right] < this.heap[smallest]) smallest = right;

            

            if (smallest === index) break;

            [this.heap[index], this.heap[smallest]] = [this.heap[smallest], this.heap[index]];

            index = smallest;

        }

    }



    peekMin() {

        return this.isEmpty() ? null : this.heap[0];

    }



    isEmpty() {

        return this.heap.length === 0;

    }

}

class OrderedArrayPriorityQueue {

    constructor() {

        this.queue = [];

    }



    // Insertion: O(n) due to finding position and shifting

    insert(element) {

        if (this.isEmpty()) {

            this.queue.push(element);

            return;

        }



        let added = false;

        for (let i = 0; i < this.queue.length; i++) {

            // Sorting in descending order so the smallest is at the end

            if (element > this.queue[i]) {

                this.queue.splice(i, 0, element);

                added = true;

                break;

            }

        }

        if (!added) this.queue.push(element);

    }



    // Extraction: O(1) from the end of the array

    extractMin() {

        if (this.isEmpty()) throw new Error("Priority Queue Underflow");

        return this.queue.pop();

    }



    peekMin() {

        return this.isEmpty() ? null : this.queue[this.queue.length - 1];

    }



    isEmpty() {

        return this.queue.length === 0;

    }

}
