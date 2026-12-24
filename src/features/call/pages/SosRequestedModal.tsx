// 담당: C | 피그마: 12 요청 완료
// B의 MiniMap 사용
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
  return (
    <Modal open={open} label="SOS 요청 완료" onClose={onClose}>
      <strong style={{ color: "var(--color-danger)" }}>
        보호자에게 알림을 요청했어요
      </strong>
      <MiniMap />
      <small>위치 확인 완료</small>
      <button type="button" style={sosButton} onClick={onResend}>
        지금 SOS 보내기
      </button>
      <button type="button" style={cancelButton} onClick={onClose}>
        취소
      </button>
    </Modal>
  );
}
