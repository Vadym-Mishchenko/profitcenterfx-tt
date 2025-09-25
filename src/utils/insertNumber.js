export const insertNumber = (value, maxHeap, minHeap) => {
  if (maxHeap.size() === 0 || value <= maxHeap.peek()) {
    maxHeap.push(value);
  } else {
    minHeap.push(value);
  }
  if (maxHeap.size() > minHeap.size() + 1) {
    minHeap.push(maxHeap.pop());
  } else if (minHeap.size() > maxHeap.size() + 1) {
    maxHeap.push(minHeap.pop());
  }
};
