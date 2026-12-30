// 담당: A
// 규칙과 문구는 피그마 03·04 에러 문구 기준입니다.

/** 영문·숫자·특수문자 모두 포함 8~20자 */
export const isValidPassword = (v: string) =>
  /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9\s]).{8,20}$/.test(v) && !/\s/.test(v);

/** 한글·영문·숫자 2~12자 */
export const isValidNickname = (v: string) => /^[가-힣A-Za-z0-9]{2,12}$/.test(v);

/** 010으로 시작하는 휴대전화 번호 (하이픈 허용) */
export const isValidPhone = (v: string) => /^01[016789]-?\d{3,4}-?\d{4}$/.test(v);

/** 비교·저장용: 숫자만 남김 */
export const normalizePhone = (v: string) => v.replace(/\D/g, '');

export const MESSAGES = {
  nickname: '닉네임은 한글, 영문, 숫자 2~12자로 입력해 주세요.',
  password: '영문, 숫자, 특수문자를 사용하여 8~20자로 입력해 주세요.',
  passwordMismatch: '비밀번호가 일치하지 않습니다.',
  phone: '올바른 휴대전화 번호를 입력해 주세요.',
  guardianPhone: '올바른 전화번호를 입력해 주세요.',
  name: '이름을 입력해주세요.',
  codeWrong: '인증번호가 일치하지 않습니다.',
  codeExpired: '인증 시간이 만료되었습니다. 재전송해 주세요.',
  sendFailed: '인증번호를 보내지 못했습니다. 잠시 후 다시 시도해 주세요.',
  network: '요청에 실패했습니다. 잠시 후 다시 시도해 주세요.',
} as const;
