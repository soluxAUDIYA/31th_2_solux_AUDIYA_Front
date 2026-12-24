// 담당: C | 피그마: 11
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { PERSONAS, PersonaAvatar } from "@/entities/persona";
import { requestSos } from "../api";
import { SosRequestedModal } from "./SosRequestedModal";
import { sosButton, cancelButton } from "./sosStyles";

type SosState = "idle" | "sending" | "sent" | "failed";

export function AiCallPage() {
  const navigate = useNavigate();
  const [sos, setSos] = useState<SosState>("idle");

  const sendSos = async () => {
    setSos("sending");
    try {
      await requestSos();
      setSos("sent");
    } catch {
      setSos("failed");
    }
  };

  return (
    <main
      className="page"
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        gap: "var(--space-4)",
        textAlign: "center",
      }}
    >
      <div
        style={{ display: "flex", alignItems: "center", gap: "var(--space-2)" }}
      >
        <button
          type="button"
          aria-label="지도 보기"
          onClick={() => navigate(ROUTES.ReturnProgressPage)}
        >
          🗺️
        </button>
        <div
          style={{
            flex: 1,
            padding: "var(--space-3)",
            borderRadius: 24,
            background: "#fff",
            color: "#111827",
            fontSize: 13,
          }}
        >
          30m 앞 세븐일레븐 편의점에서 우회전 하세요
        </div>
      </div>

      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <PersonaAvatar persona={PERSONAS[0]} size={200} />
      </div>

      <div>
        <strong style={{ color: "var(--color-primary)", fontSize: 20 }}>
          8분 남았어요
        </strong>
        <p style={{ color: "var(--color-text-sub)", fontSize: 12 }}>
          남은 거리 1.1km
        </p>
        <progress
          value={70}
          max={100}
          aria-label="귀가 진행률"
          style={{ width: "100%", accentColor: "var(--color-primary)" }}
        />
      </div>

      <ul
        style={{
          textAlign: "left",
          fontSize: 12,
          color: "var(--color-text-sub)",
          background: "var(--color-surface)",
          borderRadius: "var(--radius-md)",
          padding: "var(--space-3) var(--space-6)",
        }}
      >
        <li>
          위험 감지 후 안전 확인에 응답이 없으면, 보호자에게 위치와 상황을
          보내요.
        </li>
        <li>위험 암호를 말해 은밀하게 SOS를 요청할 수 있어요.</li>
      </ul>

      {sos === "failed" && (
        <p role="alert" style={{ color: "var(--color-danger)" }}>
          SOS를 보내지 못했어요. 다시 보내거나{" "}
          <a href="tel:112" style={{ color: "inherit" }}>
            112에 전화
          </a>
          하세요.
        </p>
      )}

      <div style={{ display: "flex", gap: "var(--space-2)" }}>
        <button
          type="button"
          style={sosButton}
          onClick={sendSos}
          disabled={sos === "sending"}
        >
          {sos === "sending" ? "보내는 중" : "SOS 즉시 전송"}
        </button>
        <button
          type="button"
          style={cancelButton}
          onClick={() => navigate(ROUTES.ArrivalCompletePage)}
        >
          도착 확인
        </button>
      </div>

      <SosRequestedModal
        open={sos === "sent"}
        onResend={sendSos}
        onClose={() => setSos("idle")}
      />
    </main>
  );
}
