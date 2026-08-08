'use client';

import { useState, useEffect, useRef } from 'react';
import { useInView } from 'motion/react';

export function useCountUp(target: number, options: { duration?: number; decimals?: number } = {}) {
  const { duration = 2000, decimals = 0 } = options;
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const hasStarted = useRef(false);

  useEffect(() => {
    if (isInView && !hasStarted.current) {
      hasStarted.current = true;
      let startTimestamp: number | null = null;
      
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        
        // Cubic ease out: 1 - (1 - p)^3
        const easeProgress = 1 - Math.pow(1 - progress, 3);
        const currentCount = easeProgress * target;
        
        setCount(currentCount);
        
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      
      window.requestAnimationFrame(step);
    }
  }, [isInView, target, duration]);

  return [ref, count.toFixed(decimals)] as const;
}
