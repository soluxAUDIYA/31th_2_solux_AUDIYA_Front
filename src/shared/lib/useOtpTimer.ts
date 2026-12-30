// 담당: A
// 인증번호 남은 시간 타이머 (기본 3분, 표시 형식 "2:31").
// start()를 부를 때마다 처음부터 다시 셉니다.
import { useCallback, useEffect, useState } from 'react';

export function useOtpTimer(seconds = 180) {
  const [left, setLeft] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (left <= 0) return;
    const t = setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [left]);

  const start = useCallback(() => {
    setStarted(true);
    setLeft(seconds);
  }, [seconds]);

  const stop = useCallback(() => {
    setStarted(false);
    setLeft(0);
  }, []);

  const label = `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
  return { left, label, start, stop, started, expired: started && left === 0 };
}
