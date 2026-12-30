// 담당: C | 피그마: 07·11·17
import type { Persona } from "./types";

export interface PersonaAvatarProps {
  persona: Persona;
  size?: number; 
}

export function PersonaAvatar({ persona, size = 56 }: PersonaAvatarProps) {
  if (persona.image) {
    return (
      <img
        src={persona.image}
        alt={persona.name}
        width={size}
        height={size}
        style={{ borderRadius: "50%", objectFit: "cover" }}
      />
    );
  }

  return (
    <div
      aria-label={persona.name}
      style={{
        width: size,
        height: size,
        borderRadius: "50%",
        background: "#4b5563",
        color: "#fff",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontWeight: 700,
        fontSize: size * 0.4,
      }}
    >
      {persona.name[0]}
    </div>
  );
}