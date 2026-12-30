// 담당: A
// URL의 ?t= 토큰으로 데이터를 불러오는 공통 훅
import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ApiError } from '@/shared/lib/apiClient';

export type GuardianDataState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'ready'; data: T; token: string };

export function useGuardianData<T>(load: (token: string) => Promise<T>): GuardianDataState<T> {
  const [params] = useSearchParams();
  const token = params.get('t') ?? '';
  const [state, setState] = useState<GuardianDataState<T>>({ status: 'loading' });

  useEffect(() => {
    let alive = true;
    setState({ status: 'loading' });
    load(token)
      .then((data) => alive && setState({ status: 'ready', data, token }))
      .catch((e) => {
        if (!alive) return;
        const expired = e instanceof ApiError && (e.status === 401 || e.status === 404 || e.status === 410);
        setState({
          status: 'error',
          message: expired ? '만료되었거나 올바르지 않은 링크예요.' : '정보를 불러오지 못했어요. 잠시 후 다시 시도해 주세요.',
        });
      });
    return () => {
      alive = false;
    };
    // load는 모듈 함수라 바뀌지 않음
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  return state;
}
