export const createHeap = (compare) => {
  const data = [];

  const size = () => data.length;
  const peek = () => data[0];
  const swap = (i, j) => ([data[i], data[j]] = [data[j], data[i]]);

  const bubbleUp = (index) => {
    const element = data[index];

    while (index > 0) {
      const parentIndex = Math.floor((index - 1) / 2);
      const parent = data[parentIndex];

      if (compare(parent, element)) break;

      swap(index, parentIndex);
      index = parentIndex;
    }
  };

  const bubbleDown = (index) => {
    const length = data.length;
    const element = data[index];

    while (true) {
      const left = 2 * index + 1;
      const right = 2 * index + 2;
      let swapIndex = null;

      if (left < length && !compare(element, data[left])) {
        swapIndex = left;
      }
      if (
        right < length &&
        ((swapIndex === null && !compare(element, data[right])) ||
          (swapIndex !== null && !compare(data[swapIndex], data[right])))
      ) {
        swapIndex = right;
      }
      if (swapIndex === null) break;

      swap(index, swapIndex);
      index = swapIndex;
    }
  };

  const push = (value) => {
    data.push(value);
    bubbleUp(data.length - 1);
  };

  const pop = () => {
    if (!data.length) return null;

    const top = data[0];
    const end = data.pop();

    if (data.length) {
      data[0] = end;
      bubbleDown(0);
    }

    return top;
  };

  return { size, peek, push, pop };
};
