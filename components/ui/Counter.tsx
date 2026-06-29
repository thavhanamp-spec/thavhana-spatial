"use client";

import { useEffect, useState } from "react";

interface Props {
  end: number;
}

export default function Counter({ end }: Props) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let current = 0;

    const interval = setInterval(() => {
      current++;

      setCount(current);

      if (current >= end) {
        clearInterval(interval);
      }
    }, 25);

    return () => clearInterval(interval);
  }, [end]);

  return <>{count}</>;
}