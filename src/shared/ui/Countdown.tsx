import { useEffect, useRef, useState } from "react";

export interface CountdownProps {
  seconds: number;
  onEnd: () => void;
}

export function Countdown({ seconds, onEnd }: CountdownProps) {
  const [left, setLeft] = useState(seconds);
  const onEndRef = useRef(onEnd);
  onEndRef.current = onEnd;

  useEffect(() => {
    const endAt = Date.now() + seconds * 1000;
    setLeft(seconds);

    const timer = window.setInterval(() => {
      const next = Math.max(0, Math.ceil((endAt - Date.now()) / 1000));
      setLeft(next);
      if (next === 0) {
        window.clearInterval(timer);
        onEndRef.current();
      }
    }, 250);

    return () => window.clearInterval(timer);
  }, [seconds]);

  return (
    <div role="timer" style={{ color: "var(--color-danger)", fontWeight: 700 }}>
      <span style={{ fontSize: 48, fontWeight: 800 }}>{left}</span> 초 후
    </div>
  );
}
