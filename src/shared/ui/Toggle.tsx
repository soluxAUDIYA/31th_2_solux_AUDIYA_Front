export interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}

export function Toggle({ checked, onChange, label }: ToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      style={{
        width: 40,
        height: 22,
        padding: 2,
        flexShrink: 0,
        display: "flex",
        justifyContent: checked ? "flex-end" : "flex-start",
        border: "none",
        borderRadius: 11,
        background: checked ? "var(--color-primary)" : "#4b5563",
        cursor: "pointer",
      }}
    >
      <span
        style={{
          width: 18,
          height: 18,
          borderRadius: "50%",
          background: "#fff",
        }}
      />
    </button>
  );
}
