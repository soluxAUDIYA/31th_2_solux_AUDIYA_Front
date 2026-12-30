// 담당: C | 피그마: 13
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PERSONAS, PersonaAvatar } from "@/entities/persona";
import { ReturnStatsCard } from "@/entities/trip"; // 소요시간 거리
import { notifyArrival } from "../api";

export function ArrivalCompletePage() {
  const navigate = useNavigate();
  const [notice, setNotice] = useState("도착 알림을 보내는 중이에요");
  const sentRef = useRef(false); // 개발 모드에서 두 번 보내는 것을 막음

  useEffect(() => {
    if (sentRef.current) return;
    sentRef.current = true;
    notifyArrival()
      .then(() => setNotice("엄마님께 안심 도착 알림이 전송되었습니다"))
      .catch(() =>
        setNotice("도착 알림을 보내지 못했어요. 보호자에게 직접 연락해 주세요"),
      );
  }, []);

  return (
    <main
      className="page"
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "var(--space-4)",
        textAlign: "center",
      }}
    >
      <p
        role="status"
        style={{
          width: "100%",
          padding: "var(--space-3)",
          borderRadius: 24,
          background: "#fff",
          color: "#111827",
          fontSize: 13,
        }}
      >
        {notice}
      </p>

      <div>
        <strong style={{ color: "var(--color-primary)", fontSize: 20 }}>
          안전 귀가 완료
        </strong>
        <p>푹 쉬고, 내일 또 같이 가자!</p>
      </div>

      <PersonaAvatar persona={PERSONAS[0]} size={180} />

      <ReturnStatsCard stats={{ totalMinutes: 18, distanceKm: 1.4 }} />

      <div
        style={{
          width: "100%",
          padding: "var(--space-3)",
          border: "1px solid var(--color-primary)",
          borderRadius: "var(--radius-md)",
          textAlign: "left",
          fontSize: 12,
        }}
      >
        <p style={{ marginTop: 0 }}>신정원님이 보낸 귀가 완료 메시지</p>
        “아빠 부엉이 AI 목소리랑 무사히 도착했어! 고마워 엄마 😊”
      </div>

      <button
        type="button"
        onClick={() => navigate(ROUTES.HomePage)}
        style={{
          marginTop: "auto",
          width: "100%",
          padding: "var(--space-4)",
          border: "none",
          borderRadius: "var(--radius-md)",
          background: "var(--color-primary)",
          color: "#111827",
          fontWeight: 700,
          cursor: "pointer",
        }}
      >
        안심 홈화면으로
      </button>
    </main>
  );
}
