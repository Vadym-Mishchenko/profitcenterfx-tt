export const getMedian = (maxHeap, minHeap) => {
  if (maxHeap.size() === minHeap.size()) {
    return (maxHeap.peek() + minHeap.peek()) / 2;
  }

  return maxHeap.size() > minHeap.size() ? maxHeap.peek() : minHeap.peek();
};
