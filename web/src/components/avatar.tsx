'use client';

import { useMemo } from "react";
import { clsx } from "clsx";
import type { User } from "../lib/mockData";

type AvatarProps = {
  user: User;
  size?: "sm" | "md" | "lg" | "xl";
  showPresence?: boolean;
  className?: string;
};

const sizeMap = {
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-14 text-lg"
};

const presenceOffset = {
  sm: "size-2.5 border-2",
  md: "size-3 border-2",
  lg: "size-3.5 border-[3px]",
  xl: "size-4 border-[3px]"
};

export function Avatar({ user, size = "md", showPresence = false, className }: AvatarProps) {
  const initials = useMemo(() => {
    const [first = "", second = ""] = user.name.split(" ");
    return (first[0] ?? "") + (second[0] ?? "");
  }, [user.name]);

  const gradient = useMemo(() => {
    if (user.accentColor) return user.accentColor;
    const colors = ["#3b82f6", "#ec4899", "#22c55e", "#f97316", "#8b5cf6", "#14b8a6"];
    const index = user.id.charCodeAt(0) % colors.length;
    const next = colors[(index + 2) % colors.length];
    return `linear-gradient(135deg, ${colors[index]}, ${next})`;
  }, [user]);

  return (
    <div className={clsx("relative inline-flex items-center justify-center", className)}>
      <div
        className={clsx(
          "overflow-hidden rounded-full bg-zinc-200 font-semibold uppercase text-white shadow-inner",
          sizeMap[size]
        )}
        style={{ backgroundImage: gradient }}
      >
        <span className="tracking-wide">{initials}</span>
      </div>
      {showPresence && (
        <span
          className={clsx(
            "absolute bottom-0 right-0 rounded-full bg-emerald-500 shadow ring-white",
            presenceOffset[size]
          )}
          hidden={!user.isOnline}
        />
      )}
    </div>
  );
}
