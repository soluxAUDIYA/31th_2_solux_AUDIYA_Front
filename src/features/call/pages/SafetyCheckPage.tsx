// 담당: C | 피그마: 12
// 2단계 15초 대기 → 3단계 SosConfirmModal → SosRequestedModal
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTES } from "@/app/routes";
import { Countdown } from "@/shared/ui";
import { getSafetyPhrases, requestSos } from "../api";
import { SosConfirmModal } from "./SosConfirmModal";
import { SosRequestedModal } from "./SosRequestedModal";
import { sosButton, cancelButton } from "./sosStyles";

type Step = "check" | "confirm" | "sending" | "sent" | "failed";

export function SafetyCheckPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>("check");
  const [safePhrase, setSafePhrase] = useState<string>();
  const sendingRef = useRef(false); // 버튼과 타이머가 겹쳐 두 번 보내는 것을 막음

  useEffect(() => {
    // 문구를 못 불러와도 SOS 흐름은 계속되어야 함
    getSafetyPhrases()
      .then((phrases) => setSafePhrase(phrases.safe))
      .catch(() => {});
  }, []);

  const backToCall = () => navigate(ROUTES.AiCallPage);

  const sendSos = async () => {
    if (sendingRef.current) return;
    sendingRef.current = true;
    setStep("sending");
    try {
      await requestSos();
      setStep("sent");
    } catch {
      setStep("failed");
    } finally {
      sendingRef.current = false;
    }
  };

  return (
    <main
      className="page"
      style={{
        minHeight: "100dvh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: "var(--space-3)",
        textAlign: "center",
      }}
    >
      <p role="alert" style={{ marginBottom: "auto" }}>
        ⚠️ 경로를 이탈했거나 대답이 없습니다
      </p>

      {step === "check" && (
        <>
          <Countdown seconds={15} onEnd={() => setStep("confirm")} />
          <p>안전 확인 응답을 기다리고 있어요</p>
        </>
      )}
      {step === "sending" && <p role="status">SOS를 보내는 중이에요</p>}
      {step === "failed" && (
        <p role="alert" style={{ color: "var(--color-danger)" }}>
          SOS를 보내지 못했어요. 다시 보내거나{" "}
          <a href="tel:112" style={{ color: "inherit" }}>
            112에 전화
          </a>
          하세요.
        </p>
      )}

      <button
        type="button"
        style={sosButton}
        onClick={sendSos}
        disabled={step === "sending"}
      >
        도움이 필요해요
      </button>
      <button
        type="button"
        style={cancelButton}
        onClick={backToCall}
        disabled={step === "sending"}
      >
        괜찮아요
      </button>

      <SosConfirmModal
        open={step === "confirm"}
        safePhrase={safePhrase}
        onSend={sendSos}
        onCancel={backToCall}
      />
      <SosRequestedModal
        open={step === "sent"}
        onResend={sendSos}
        onClose={backToCall}
      />
    </main>
  );
}
