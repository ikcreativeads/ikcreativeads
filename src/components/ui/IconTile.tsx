import type { ComponentType } from "react";

export type IconType = ComponentType<{ className?: string; strokeWidth?: number }>;

const SIZES = {
  sm: { tile: "h-9 w-9 rounded-lg", icon: "h-4 w-4" },
  md: { tile: "h-11 w-11 rounded-xl", icon: "h-5 w-5" },
  lg: { tile: "h-12 w-12 rounded-xl", icon: "h-6 w-6" },
};

export default function IconTile({ icon: Icon, size = "md" }: { icon: IconType; size?: keyof typeof SIZES }) {
  const s = SIZES[size];
  return (
    <span
      className={`flex shrink-0 items-center justify-center border border-[#D4A94B]/20 bg-[#D4A94B]/10 ${s.tile}`}
      aria-hidden="true"
    >
      <Icon className={`${s.icon} text-[#D4A94B]`} strokeWidth={1.75} />
    </span>
  );
}
