// 담당: A | 피그마: 문자 발송 예시
// 보호자에게 보내는 SMS 문구. 실제 발송은 백엔드에서 하므로, 문구를 맞출 때 참고용으로 씁니다.
// 링크는 이 앱의 보호자 화면으로 연결됩니다.
//   위험확인 → /guardian/alert?t=토큰 (18 → 19-A)
//   안전귀가 → /guardian/safe-return?t=토큰 (19-B)

export const smsTemplates = {
  danger: (userName: string, link: string) =>
    `[어디야]에서 ${userName}님의 위험확인 문자가 발송되었습니다.\n링크를 클릭하여 확인해주세요.\n${link}`,
  safeReturn: (userName: string, link: string) =>
    `[어디야]에서 ${userName}님의 안전귀가 문자가 발송되었습니다.\n링크를 클릭하여 확인해주세요.\n${link}`,
  resolved: (userName: string) => `[어디야] ${userName}님의 위험상황이 종료되었습니다.`,
};

/** 앱 주소 + 경로 + 토큰으로 보호자 링크 만들기 */
export const guardianLink = (origin: string, kind: 'danger' | 'safeReturn', token: string) =>
  `${origin}${kind === 'danger' ? '/guardian/alert' : '/guardian/safe-return'}?t=${encodeURIComponent(token)}`;
