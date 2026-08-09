/**
 * Single source of truth for team colour mapping.
 * Team A = purple (primary family), Team B = amber. Never flip this anywhere.
 */
export type Team = "A" | "B";
export type SlotId = "A" | "B" | "A1" | "A2" | "B1" | "B2";

export const teamOf = (slot: SlotId): Team => (slot.startsWith("A") ? "A" : "B");

export const TEAM = {
  A: {
    label: "Team A",
    text: "text-team-a",
    bg: "bg-team-a",
    softBg: "bg-team-a/15",
    softText: "text-team-a-soft",
    border: "border-team-a",
    ring: "shadow-[0_0_0_2px_var(--team-a),0_8px_24px_rgba(52,17,126,0.32)]",
    stroke: "var(--team-a)",
  },
  B: {
    label: "Team B",
    text: "text-team-b",
    bg: "bg-team-b",
    softBg: "bg-team-b/15",
    softText: "text-team-b-soft",
    border: "border-team-b",
    ring: "shadow-[0_0_0_2px_var(--team-b),0_8px_24px_rgba(52,17,126,0.32)]",
    stroke: "var(--team-b)",
  },
} as const;

export const teamStyles = (slot: SlotId) => TEAM[teamOf(slot)];
