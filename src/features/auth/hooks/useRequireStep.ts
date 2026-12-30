// 담당: A
// 회원가입 단계를 건너뛰고 들어오면 앞 단계로 돌려보냅니다.
// 개발 중(npm run dev)에는 /dev 에서 바로 화면을 볼 수 있도록 검사하지 않습니다.
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function useRequireStep(ok: boolean, redirectTo: string) {
  const navigate = useNavigate();
  useEffect(() => {
    if (!ok && !import.meta.env.DEV) navigate(redirectTo, { replace: true });
  }, [ok, redirectTo, navigate]);
}
