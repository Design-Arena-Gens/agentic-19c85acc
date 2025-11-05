'use client';

import { useState } from "react";
import { Bell, Facebook, Home, Menu, MessageCircle, Play, Search, Store, Users } from "lucide-react";
import { clsx } from "clsx";
import { currentUser } from "../lib/mockData";
import { Avatar } from "./avatar";

const navItems = [
  { id: "home", icon: Home, label: "Home", active: true },
  { id: "video", icon: Play, label: "Watch" },
  { id: "marketplace", icon: Store, label: "Marketplace" },
  { id: "groups", icon: Users, label: "Groups" },
  { id: "menu", icon: Menu, label: "Menu" }
];

const actionItems = [
  { id: "messenger", icon: MessageCircle, label: "Messenger" },
  { id: "notifications", icon: Bell, label: "Notifications" }
];

export function TopBar() {
  const [search, setSearch] = useState("");

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center border-b bg-white/90 px-4 backdrop-blur">
      <div className="flex w-1/3 items-center gap-3">
        <div className="flex size-10 items-center justify-center rounded-full bg-facebook-blue text-white shadow-card">
          <Facebook className="size-6" />
        </div>
        <label className="flex flex-1 items-center gap-2 rounded-full bg-zinc-100 px-4 py-2 text-sm text-zinc-600">
          <Search className="size-4" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="w-full bg-transparent outline-none"
            placeholder="Search Facebook"
            aria-label="Search Facebook"
          />
        </label>
      </div>

      <nav aria-label="Primary" className="flex flex-1 items-center justify-center gap-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            className={clsx(
              "flex flex-col items-center rounded-xl px-6 py-2 text-sm font-semibold text-zinc-500 transition-all",
              item.active
                ? "text-facebook-blue"
                : "hover:bg-zinc-100 hover:text-facebook-blue"
            )}
          >
            <item.icon className={clsx("size-6", item.active && "fill-current")} />
            <span className="sr-only">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="flex w-1/3 items-center justify-end gap-2">
        {actionItems.map((item) => (
          <button
            key={item.id}
            className="flex size-10 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition hover:bg-zinc-200"
            aria-label={item.label}
          >
            <item.icon className="size-5" />
          </button>
        ))}
        <button className="flex items-center gap-2 rounded-full bg-zinc-100 pl-1 pr-3 text-sm font-semibold text-zinc-700 transition hover:bg-zinc-200">
          <Avatar user={currentUser} size="sm" showPresence />
          <span>{currentUser.name.split(" ")[0]}</span>
        </button>
      </div>
    </header>
  );
}
