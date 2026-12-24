// 담당: C | 피그마: 07·17
import type { Persona } from "./types";

export interface SpeechBubbleProps {
  persona: Persona;
}

export function SpeechBubble({ persona }: SpeechBubbleProps) {
  return (
    <div style={{ position: "relative", display: "inline-block" }}> 
    {/* 꼬리 말풍선 기준으로 붙이는 틀 */}
      <div
        style={{
          background: "#FFC700",
          color: "#111827",
          borderRadius: 16,
          padding: "10px 16px",
          fontSize: 13,
          fontWeight: 600,
          textAlign: "center",
          lineHeight: 1.4,
        }}
      >
        {persona.greeting}
      </div>
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: -8,
          transform: "translateX(-50%)",
          width: 0,
          height: 0,
          borderLeft: "8px solid transparent",
          borderRight: "8px solid transparent",
          borderTop: "10px solid #FFC700",
        }}
      />
    </div>
  );
}