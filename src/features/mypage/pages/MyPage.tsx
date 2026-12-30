// 담당: C | 피그마: 14
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { ReturnHistoryItem, type ReturnHistory } from "@/entities/trip";
import { getSafetyPhrases } from "@/features/call/api";
import { getMe } from "../api";
import { ProfileHeader } from "../components/ProfileHeader";

// TODO: 귀가 기록 API가 정해지면 교체
const HISTORIES: ReturnHistory[] = [
  {
    id: "1",
    from: "역삼대로 스튜디오",
    to: "대치동 우리집",
    endedAt: "1월 25일 22:15",
    distanceKm: 1.2,
    result: "arrived",
  },
  {
    id: "2",
    from: "숙명여자대학교",
    to: "대치동 우리집",
    endedAt: "1월 25일 22:15",
    distanceKm: 1.2,
    result: "arrived",
  },
  {
    id: "3",
    from: "숙명여자대학교",
    to: "대치동 우리집",
    endedAt: "1월 25일 22:15",
    distanceKm: 1.2,
    result: "sos",
  },
];

const cardStyle = {
  background: "var(--color-surface)",
  borderRadius: "var(--radius-md)",
  padding: "var(--space-4)",
  marginTop: "var(--space-4)",
} as const;

const rowStyle = {
  display: "flex",
  justifyContent: "space-between",
  padding: "var(--space-2) 0",
  color: "var(--color-text)",
  textDecoration: "none",
  fontSize: 14,
} as const;

export function MyPage() {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("");
  const [dangerPhrase, setDangerPhrase] = useState("");

  useEffect(() => {
    getMe()
      .then((me) => setNickname(me.nickname))
      .catch(() => setNickname("정보를 불러오지 못했어요"));
    getSafetyPhrases()
      .then((p) => setDangerPhrase(p.danger))
      .catch(() => {});
  }, []);

  return (
    <main className="page">
      <ProfileHeader
        nickname={nickname}
        onBack={() => navigate(ROUTES.HomePage)}
      />

      <div style={{ textAlign: "center" }}>
        <small style={{ color: "var(--color-text-sub)" }}>
          비상 SOS 연결 상태
        </small>
        <div style={{ fontWeight: 700 }}>엄마 010-0000-0000</div>
      </div>

      <nav style={cardStyle} aria-label="안전 및 AI 서비스 설정">
        <small style={{ color: "var(--color-text-sub)" }}>
          안전 및 AI 서비스 설정
        </small>
        <Link to={ROUTES.ContactManagePage} style={rowStyle}>
          <span>비상 연락처 관리</span>
          <span>›</span>
        </Link>
        <Link to={ROUTES.SafetySettingPage} style={rowStyle}>
          <span>안전 암호 및 AI 감지 설정</span>
          <span style={{ color: "var(--color-primary)" }}>
            {dangerPhrase} ›
          </span>
        </Link>
        <Link to={ROUTES.AiSettingPage} style={rowStyle}>
          <span>AI 페르소나 이름 설정</span>
          <span>›</span>
        </Link>
        <div style={{ ...rowStyle, color: "var(--color-text-sub)" }}>
          <span>닉네임 및 비밀번호 변경</span>
          <span>준비 중</span>
        </div>
      </nav>

      <section style={cardStyle}>
        <small style={{ color: "var(--color-text-sub)" }}>최근 귀가 기록</small>
        {HISTORIES.map((history) => (
          <ReturnHistoryItem key={history.id} history={history} />
        ))}
      </section>

      <button
        type="button"
        onClick={() => navigate(ROUTES.LoginPage)}
        style={{
          width: "100%",
          marginTop: "var(--space-6)",
          padding: "var(--space-4)",
          background: "none",
          border: "1px solid var(--color-danger)",
          borderRadius: "var(--radius-md)",
          color: "var(--color-danger)",
          cursor: "pointer",
        }}
      >
        로그아웃
      </button>
    </main>
  );
}
