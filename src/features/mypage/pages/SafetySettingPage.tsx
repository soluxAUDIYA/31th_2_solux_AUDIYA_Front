// 담당: C | 피그마: 16
// TODO: A의 SafetyPhraseFields가 완성되면 입력칸 교체
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import type { Sensitivity } from "@/entities/safety";
import {
  getSafetySettings,
  saveSafetySettings,
  type SafetySettings,
} from "../api";

const LEVELS = ["둔감", "보통", "민감", "매우 민감"];

const PHRASES = [
  {
    key: "danger",
    title: "비상 메시지 발송 문구",
    help: "AI 통화 중에 이 말을 하면 위험 상황으로 인식합니다.",
    color: "var(--color-danger)",
  },
  {
    key: "safe",
    title: "안전 확인 문구",
    help: "이 문구로 응답하면 귀가를 재개합니다.",
    color: "#22c55e",
  },
] as const;

const SLIDERS = [
  { key: "soundLevel", title: "데시벨 급증 & 비명 감지" },
  { key: "routeLevel", title: "경로 이탈 및 비정상 정지" },
] as const;

const cardStyle = {
  background: "var(--color-surface)",
  borderRadius: "var(--radius-md)",
  padding: "var(--space-4)",
} as const;

function findError({ danger, safe }: SafetySettings) {
  const a = danger.replace(/\s/g, "");
  const b = safe.replace(/\s/g, "");
  if (a.length < 3 || b.length < 3) return "문구는 3자 이상 입력해 주세요.";
  if (a.includes(b) || b.includes(a))
    return "두 문구가 너무 비슷합니다. 서로 구분되는 문구로 설정해 주세요.";
  return "";
}

export function SafetySettingPage() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<SafetySettings>();
  const [message, setMessage] = useState("");

  useEffect(() => {
    getSafetySettings()
      .then(setSettings)
      .catch(() => setMessage("설정을 불러오지 못했어요"));
  }, []);

  const update = (changed: Partial<SafetySettings>) => {
    if (!settings) return;
    setSettings({ ...settings, ...changed });
    setMessage("");
  };

  const error = settings ? findError(settings) : "";

  const save = async () => {
    if (!settings) return;
    try {
      await saveSafetySettings(settings);
      setMessage("저장했어요");
    } catch {
      setMessage("저장하지 못했어요. 다시 시도해 주세요");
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
      }}
    >
      <header
        style={{ display: "flex", alignItems: "center", gap: "var(--space-3)" }}
      >
        <button
          type="button"
          aria-label="뒤로가기"
          onClick={() => navigate(-1)}
          style={{
            background: "none",
            border: "none",
            color: "var(--color-text)",
            fontSize: 28,
            cursor: "pointer",
          }}
        >
          &lsaquo;
        </button>
        <h1 style={{ fontSize: 18 }}>안전 및 AI 감지 설정</h1>
      </header>

      {settings && (
        <>
          {PHRASES.map(({ key, title, help, color }) => (
            <label
              key={key}
              style={{ ...cardStyle, border: `1px solid ${color}` }}
            >
              <strong style={{ color, fontSize: 13 }}>{title}</strong>
              <input
                value={settings[key]}
                maxLength={20}
                onChange={(e) => update({ [key]: e.target.value })}
                style={{
                  display: "block",
                  boxSizing: "border-box",
                  width: "100%",
                  margin: "var(--space-2) 0",
                  padding: "var(--space-3)",
                  background: "var(--color-bg)",
                  border: "none",
                  borderRadius: 8,
                  color: "var(--color-text)",
                }}
              />
              <small style={{ color }}>{help}</small>
            </label>
          ))}

          <section style={cardStyle}>
            <small style={{ color: "var(--color-text-sub)" }}>
              AI 이상 전조 감지 민감도
            </small>
            {SLIDERS.map(({ key, title }) => (
              <label
                key={key}
                style={{
                  display: "block",
                  marginTop: "var(--space-4)",
                  fontSize: 14,
                }}
              >
                <span
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  {title}
                  <span style={{ color: "var(--color-primary)" }}>
                    {LEVELS[settings[key] - 1]}
                  </span>
                </span>
                <input
                  type="range"
                  min={1}
                  max={4}
                  value={settings[key]}
                  onChange={(e) =>
                    update({ [key]: Number(e.target.value) as Sensitivity })
                  }
                  style={{ width: "100%", accentColor: "var(--color-primary)" }}
                />
              </label>
            ))}
          </section>
        </>
      )}

      <p
        role="status"
        style={{
          marginTop: "auto",
          textAlign: "center",
          color: error ? "var(--color-danger)" : "var(--color-text)",
        }}
      >
        {error || message}
      </p>
      <button
        type="button"
        onClick={save}
        disabled={!settings || error !== ""}
        style={{
          width: "100%",
          padding: "var(--space-4)",
          border: "none",
          borderRadius: "var(--radius-md)",
          background: "var(--color-primary)",
          color: "#111827",
          fontWeight: 700,
          cursor: "pointer",
          opacity: !settings || error ? 0.5 : 1,
        }}
      >
        저장
      </button>
    </main>
  );
}
