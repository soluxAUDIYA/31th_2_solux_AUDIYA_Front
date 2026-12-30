// 담당: A
// 피그마에서 받은 이미지 경로. 파일은 public/assets/figma/ 에 있습니다.
// 파일이 없으면 `node scripts/fetch-figma-assets.mjs` 를 실행하세요.
const base = '/assets/figma';

export const ASSETS = {
  // 01·02 로고
  logoText: `${base}/logo-text.png`,
  logoPinDark: `${base}/logo-pin-dark.svg`,
  logoPinYellow: `${base}/logo-pin-yellow.svg`,
  // 상단 진행 표시 가운데 링
  stepActive: `${base}/step-active.svg`,
  // 02 권한 안내
  iconLocation: `${base}/icon-location.svg`,
  iconMic: `${base}/icon-mic.svg`,
  iconMessage: `${base}/icon-message.svg`,
  iconWarning: `${base}/icon-warning.svg`,
  // 입력·로그인
  iconEye: `${base}/icon-eye.svg`,
  iconLock: `${base}/icon-lock.svg`,
  iconUser: `${base}/icon-user.svg`,
  checkOn: `${base}/check-on.svg`,
  checkMark: `${base}/check-mark.svg`,
  checkOff: `${base}/check-off.svg`,
  // 04 비상연락처·안전 문구
  iconPlus: `${base}/icon-plus.svg`,
  iconChevron: `${base}/icon-chevron.svg`, // 아래 방향 원본, CSS로 -90° 회전
  iconBack: `${base}/icon-back.svg`, // 위 방향 원본, CSS로 -90° 회전
  iconPencil: `${base}/icon-pencil.svg`,
  iconPencilActive: `${base}/icon-pencil-active.svg`,
  iconBell: `${base}/icon-bell.svg`,
  iconShield: `${base}/icon-shield.svg`,
  iconInfo: `${base}/icon-info.svg`,
  iconCheckSmall: `${base}/icon-check-small.svg`,
  // 05 회원가입 완료
  owlCheer: `${base}/owl-cheer.png`,
  moon: `${base}/moon.svg`,
  cloud1: `${base}/cloud-1.svg`,
  cloud2: `${base}/cloud-2.svg`,
  cloud3: `${base}/cloud-3.svg`,
  cloud4: `${base}/cloud-4.svg`,
  // 18·19 보호자
  owlFace: `${base}/owl-face.png`,
  pinCircle: `${base}/pin-circle.svg`,
  pinMarker: `${base}/pin-marker.svg`,
  addressPin: `${base}/address-pin.svg`,
  addressPinDot: `${base}/address-pin-dot.svg`,
  mapSos: `${base}/map-sos.png`,
  mapSafe: `${base}/map-safe.png`,
} as const;
