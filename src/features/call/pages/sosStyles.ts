// 담당: C | 12번 화면·모달의 버튼 모양
import type { CSSProperties } from "react";

const base: CSSProperties = {
  width: "100%",
  padding: "var(--space-3)",
  borderRadius: "var(--radius-md)",
  border: "1px solid transparent",
  color: "#fff",
  fontSize: 14,
  cursor: "pointer",
};

export const sosButton: CSSProperties = {
  ...base,
  background: "var(--color-danger)",
};
export const cancelButton: CSSProperties = {
  ...base,
  background: "var(--color-bg)",
  borderColor: "#4b5563",
};
