import { useRef, useState } from "react";
import { createHeap, insertNumber, getMedian } from "../utils";

export const useStats = () => {
  const wsRef = useRef(null);

  // агрегаты
  const countRef = useRef(0);
  const sumRef = useRef(0);
  const sumSqRef = useRef(0);

  const maxHeapRef = useRef(createHeap((a, b) => a > b));
  const minHeapRef = useRef(createHeap((a, b) => a < b));

  const freqRef = useRef(new Map());
  const modeRef = useRef(null);
  const modeCountRef = useRef(0);

  const lostRef = useRef(0);

  // для UI
  const [isStarted, setIsStarted] = useState(false);
  const [isReceiving, setIsReceiving] = useState(false);
  const [isConnected, setIsConnected] = useState(false);

  const start = () => {
    if (wsRef.current) return;

    setIsStarted(true);
    setIsConnected(false);

    const socket = new WebSocket(
      "wss://trade.termplat.com:8800/?password=1234"
    );
    wsRef.current = socket;

    socket.onopen = () => {
      console.log("✅ Connected");
      setIsConnected(true);
    };

    socket.onmessage = (event) => {
      if (!isReceiving) setIsReceiving(true);

      const { value } = JSON.parse(event.data);

      countRef.current++;
      sumRef.current += value;
      sumSqRef.current += value * value;

      // мода
      const freq = freqRef.current;
      const newCount = (freq.get(value) || 0) + 1;
      freq.set(value, newCount);

      if (newCount > modeCountRef.current) {
        modeCountRef.current = newCount;
        modeRef.current = value;
      }

      // медиана
      insertNumber(value, maxHeapRef.current, minHeapRef.current);
    };

    socket.onerror = () => {
      lostRef.current++;
    };

    socket.onclose = () => {
      console.log("❌ Connection closed");
      lostRef.current++;
      setIsConnected(false);
    };
  };

  const getStats = () => {
    if (countRef.current === 0) return null;

    const start = performance.now();
    const mean = sumRef.current / countRef.current;
    const variance = sumSqRef.current / countRef.current - mean * mean;
    const stddev = Math.sqrt(variance);
    const median = getMedian(maxHeapRef.current, minHeapRef.current);
    const mode = modeRef.current;

    const end = performance.now();
    const elapsed = (end - start).toFixed(2);

    return { mean, stddev, median, mode, lost: lostRef.current, elapsed };
  };

  return { start, getStats, isStarted, isReceiving, isConnected };
};
