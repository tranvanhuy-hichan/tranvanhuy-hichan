'use client';
import { useEffect, useRef, useState } from 'react';

/** Đếm số từ 0 tới giá trị khi cuộn tới. Giá trị không phải số (vd "MakeAI") hiển thị nguyên văn. */
export default function CountUp({ value, duration = 1400 }: { value: string; duration?: number }) {
  const m = /^(\d+(?:\.\d+)?)(.*)$/.exec(value.trim());
  const target = m ? parseFloat(m[1]) : NaN;
  const decimals = m && m[1].includes('.') ? m[1].split('.')[1].length : 0;
  const suffix = m ? m[2] : '';
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(target);

  useEffect(() => {
    if (!m || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const k = Math.min(1, (t - start) / duration);
        setN(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); if (raf) cancelAnimationFrame(raf); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  if (!m) return <span>{value}</span>;
  return <span ref={ref}>{n.toFixed(decimals)}{suffix}</span>;
}
