// 담당: C | 피그마: 14
import type { ReturnHistory } from "./types";

export interface ReturnHistoryItemProps {
  history: ReturnHistory;
}
// history : 귀가 기록 받음(출발지,도착지,시간,거리,결과)

export function ReturnHistoryItem({ history }: ReturnHistoryItemProps) {
  const isArrived = history.result === "arrived";
  const subText = isArrived
    ? `${history.endedAt}  ${history.distanceKm}km 안심귀가 완료`
    : `${history.endedAt}  SOS요청 문자 발송 완료`;

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "8px 0",
      }}
    >
      <div>
        <div style={{ fontSize: 14, fontWeight: 600, color: "#fff" }}>
          {history.from} → {history.to}
        </div>
        <div style={{ fontSize: 11, color: "#9ca3af", marginTop: 2 }}>
          {subText}
        </div>
      </div>
      <div
        aria-label={isArrived ? "안심귀가 완료" : "SOS 요청"}
        style={{
          width: 16,
          height: 16,
          borderRadius: "50%",
          background: isArrived ? "#FFC700" : "#FF2D55",
          color: "#fff",
          fontSize: 10,
          fontWeight: 800,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        {isArrived ? "✓" : "✕"}
      </div>
    </div>
  );
}
