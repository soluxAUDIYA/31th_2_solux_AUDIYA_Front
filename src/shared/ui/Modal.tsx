import { useEffect, useRef, type ReactNode } from "react";

export interface ModalProps {
  open: boolean;
  label: string;
  onClose?: () => void;
  children: ReactNode;
}

export function Modal({ open, label, onClose, children }: ModalProps) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) boxRef.current?.focus();
  }, [open]);

  if (!open) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "var(--space-6)",
        background: "rgba(0, 0, 0, 0.6)",
      }}
    >
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        onKeyDown={(e) => e.key === "Escape" && onClose?.()}
        style={{
          width: "100%",
          maxWidth: 320,
          padding: "var(--space-6) var(--space-4) var(--space-4)",
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-2)",
          textAlign: "center",
          background: "#fffdfa",
          color: "#111827",
          border: "4px solid var(--color-danger)",
          borderRadius: 24,
        }}
      >
        {children}
      </div>
    </div>
  );
}
