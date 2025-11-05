'use client';

import {
  CalendarDays,
  Clock,
  Flag,
  Layers,
  PlaySquare,
  ShoppingBag,
  Users
} from "lucide-react";
import { shortcuts, friends } from "../lib/mockData";
import { Avatar } from "./avatar";

const menu = [
  { id: "friends", label: "Friends", icon: Users },
  { id: "events", label: "Events", icon: CalendarDays },
  { id: "groups", label: "Groups", icon: Layers },
  { id: "watch", label: "Watch", icon: PlaySquare },
  { id: "marketplace", label: "Marketplace", icon: ShoppingBag },
  { id: "memories", label: "Memories", icon: Clock },
  { id: "pages", label: "Pages", icon: Flag }
];

export function LeftSidebar() {
  return (
    <aside className="sticky top-20 hidden h-[calc(100vh-5rem)] w-72 flex-col gap-4 overflow-y-auto px-3 pb-16 lg:flex">
      <nav className="space-y-1">
        {menu.map((item) => (
          <button
            key={item.id}
            className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-semibold text-zinc-600 transition hover:bg-white hover:text-facebook-blue hover:shadow"
          >
            <span className="flex size-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-600">
              <item.icon className="size-5" />
            </span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow">
        <h2 className="text-sm font-semibold text-zinc-500">Your shortcuts</h2>
        <ul className="space-y-2 text-sm">
          {shortcuts.map((shortcut) => (
            <li key={shortcut.id}>
              <button className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-facebook-blue">
                <span className="flex size-8 items-center justify-center rounded-lg bg-zinc-100 text-zinc-500">
                  <span className="text-xs font-semibold uppercase">{shortcut.icon}</span>
                </span>
                {shortcut.label}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className="space-y-3 rounded-2xl border border-zinc-200 bg-white p-4 shadow">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-500">Birthdays</h2>
          <button className="text-xs font-semibold text-facebook-blue">See all</button>
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-rose-500/10 via-sky-500/10 to-violet-500/10 p-4">
          <Avatar user={friends[3]} size="sm" />
          <div className="text-sm text-zinc-600">
            <span className="font-semibold text-zinc-800">{friends[3].name}</span> and{" "}
            <span className="font-semibold text-zinc-800">2 others</span> have birthdays today.
          </div>
        </div>
      </div>
    </aside>
  );
}
