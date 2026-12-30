// 담당: C | 피그마: 12 3단계
// 10초 후 보호자에게 SOS
import { Countdown, Modal } from "@/shared/ui";
import { sosButton, cancelButton } from "./sosStyles";

export interface SosConfirmModalProps {
  open: boolean;
  safePhrase?: string;
  onSend: () => void;
  onCancel: () => void;
}

export function SosConfirmModal({
  open,
  safePhrase,
  onSend,
  onCancel,
}: SosConfirmModalProps) {
  return (
    <Modal open={open} label="SOS 전송 확인" onClose={onCancel}>
      <p>응답이 없어 다시 확인해요</p>
      <Countdown seconds={10} onEnd={onSend} />
      <strong style={{ color: "var(--color-danger)" }}>
        보호자에게 SOS를 보내요
      </strong>
      <small>현재 위치와 상황이 함께 전달돼요</small>
      <button type="button" style={sosButton} onClick={onSend}>
        대기 없이 즉시 SOS 발송
      </button>
      <button type="button" style={cancelButton} onClick={onCancel}>
        취소
        {safePhrase && (
          <small style={{ display: "block" }}>
            또는 “{safePhrase}”로 위험 상황 해제
          </small>
        )}
      </button>
    </Modal>
  );
}
