// 담당: C | 피그마: 17
// 이름만 변경 가능 (페르소나 선택은 07 홈에서)
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PERSONAS, PersonaAvatar } from "@/entities/persona";
import { getAiNames, saveAiNames, type AiNames } from "../api";

const arrowStyle = {
  background: "none",
  border: "none",
  color: "var(--color-text-sub)",
  fontSize: 28,
  cursor: "pointer",
} as const;

export function AiSettingPage() {
  const navigate = useNavigate();
  const [index, setIndex] = useState(0);
  const [names, setNames] = useState<AiNames>({});
  const [message, setMessage] = useState("");

  const persona = PERSONAS[index];
  const name = names[persona.id] ?? persona.name;
  const invalid = PERSONAS.some((p) => (names[p.id] ?? p.name).trim() === "");

  useEffect(() => {
    getAiNames()
      .then(setNames)
      .catch(() => setMessage("저장된 이름을 불러오지 못했어요"));
  }, []);

  const move = (step: number) =>
    setIndex((i) => (i + step + PERSONAS.length) % PERSONAS.length);

  const save = async () => {
    try {
      await saveAiNames(names);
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
        alignItems: "center",
        gap: "var(--space-4)",
        textAlign: "center",
      }}
    >
      <header
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
          gap: "var(--space-3)",
        }}
      >
        <button
          type="button"
          aria-label="뒤로가기"
          onClick={() => navigate(-1)}
          style={{ ...arrowStyle, color: "var(--color-text)" }}
        >
          &lsaquo;
        </button>
        <h1 style={{ fontSize: 18 }}>이름을 변경해주세요</h1>
      </header>

      <p
        style={{
          padding: "var(--space-3) var(--space-4)",
          borderRadius: 16,
          background: "var(--color-primary)",
          color: "#111827",
          fontSize: 13,
        }}
      >
        {persona.greeting}
      </p>

      <PersonaAvatar persona={{ ...persona, name }} size={180} />

      <div
        style={{ display: "flex", alignItems: "center", gap: "var(--space-4)" }}
      >
        <button
          type="button"
          aria-label="이전"
          style={arrowStyle}
          onClick={() => move(-1)}
        >
          &lsaquo;
        </button>
        <input
          aria-label="AI 이름"
          value={name}
          maxLength={10}
          onChange={(e) => {
            setNames({ ...names, [persona.id]: e.target.value });
            setMessage("");
          }}
          style={{
            width: 160,
            textAlign: "center",
            fontSize: 20,
            fontWeight: 700,
            background: "none",
            border: "none",
            borderBottom: "1px solid var(--color-text-sub)",
            color: "var(--color-text)",
          }}
        />
        <button
          type="button"
          aria-label="다음"
          style={arrowStyle}
          onClick={() => move(1)}
        >
          &lsaquo;
        </button>
      </div>
      <small style={{ color: "var(--color-text-sub)" }}>
        {persona.description}
      </small>

      <div aria-hidden style={{ display: "flex", gap: "var(--space-2)" }}>
        {PERSONAS.map((p, i) => (
          <span
            key={p.id}
            style={{
              width: 8,
              height: 8,
              borderRadius: "50%",
              background: i === index ? "var(--color-primary)" : "#4b5563",
            }}
          />
        ))}
      </div>

      <p role="status" style={{ marginTop: "auto", minHeight: 20 }}>
        {invalid ? "이름을 입력해 주세요" : message}
      </p>
      <button
        type="button"
        onClick={save}
        disabled={invalid}
        style={{
          width: "100%",
          padding: "var(--space-4)",
          border: "none",
          borderRadius: "var(--radius-md)",
          background: "var(--color-primary)",
          color: "#111827",
          fontWeight: 700,
          cursor: "pointer",
          opacity: invalid ? 0.5 : 1,
        }}
      >
        저장
      </button>
    </main>
  );
}
