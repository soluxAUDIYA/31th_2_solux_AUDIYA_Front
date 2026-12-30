// 담당: C | 피그마: 12 요청 완료
// B의 MiniMap 사용
import { useState } from "react";
import { MiniMap } from "@/shared/map";
import { Modal } from "@/shared/ui";
import { sosButton, cancelButton } from "./sosStyles";

export interface SosRequestedModalProps {
  open: boolean;
  onResend: () => void;
  onClose: () => void;
}

export function SosRequestedModal({
  open,
  onResend,
  onClose,
}: SosRequestedModalProps) {
  const [resent, setResent] = useState(false);

  const resend = () => {
    setResent(true);
    onResend();
  };

  const close = () => {
    setResent(false);
    onClose();
  };

  return (
    <Modal open={open} label="SOS 요청 완료" onClose={close}>
      <strong style={{ color: "var(--color-danger)" }}>
        보호자에게 알림을 요청했어요
      </strong>
      <MiniMap />
      <small role="status">
        {resent ? "SOS를 다시 보냈어요" : "위치 확인 완료"}
      </small>
      <button type="button" style={sosButton} onClick={resend}>
        지금 SOS 보내기
      </button>
      <button type="button" style={cancelButton} onClick={close}>
        취소
      </button>
    </Modal>
  );
}
