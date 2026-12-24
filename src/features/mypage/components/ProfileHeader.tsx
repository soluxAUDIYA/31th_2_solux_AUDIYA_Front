// 담당: C | 피그마: 14
export interface ProfileHeaderProps {
  nickname: string;
  imageUrl?: string;
  onBack?: () => void;
}

export function ProfileHeader({ nickname, imageUrl, onBack }: ProfileHeaderProps) {
  return (
    <div style={{ position: "relative", textAlign: "center", padding: "16px 0" }}>
      <button
        type="button"
        onClick={onBack}
        aria-label="뒤로가기"
        style={{
          position: "absolute",
          left: 0,
          top: 16,
          background: "none",
          border: "none",
          color: "#fff",
          fontSize: 20,
          cursor: "pointer",
        }}
      >
        ‹
      </button>

      <div style={{ fontSize: 12, color: "#FFC700" }}>안심 프로필 인증 계정</div>

      <div style={{ margin: "24px 0 12px", display: "flex", justifyContent: "center" }}>
        {imageUrl ? (
          <img
            src={imageUrl}
            alt="프로필"
            width={96}
            height={96}
            style={{ borderRadius: "50%", objectFit: "cover" }}
          />
        ) : (
          <div
            aria-label="프로필"
            style={{
              width: 96,
              height: 96,
              borderRadius: "50%",
              background: "#FFC700",
            }}
          />
        )}
      </div>

      <div style={{ fontSize: 22, fontWeight: 700, color: "#fff" }}>{nickname}</div>
    </div>
  );
}
