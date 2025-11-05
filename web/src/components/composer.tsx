'use client';

import { ImagePlus, Laugh, MapPin, Menu } from "lucide-react";
import { useState } from "react";
import { Avatar } from "./avatar";
import { currentUser } from "../lib/mockData";

const quickActions = [
  { id: "live", label: "Live video", icon: Menu, color: "text-rose-500" },
  { id: "photo", label: "Photo/video", icon: ImagePlus, color: "text-emerald-500" },
  { id: "activity", label: "Feeling/activity", icon: Laugh, color: "text-amber-500" }
];

export function Composer() {
  const [message, setMessage] = useState("");

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow">
      <div className="flex items-center gap-3">
        <Avatar user={currentUser} showPresence />
        <input
          value={message}
          onChange={(event) => setMessage(event.target.value)}
          placeholder="What's on your mind?"
          className="flex-1 rounded-full bg-zinc-100 px-4 py-2 text-sm text-zinc-600 outline-none transition focus:bg-zinc-200"
        />
        <button className="rounded-full bg-facebook-blue px-4 py-2 text-sm font-semibold text-white shadow-card transition hover:bg-blue-600">
          Share
        </button>
      </div>
      <div className="mt-4 flex items-center justify-between border-t pt-3 text-sm text-zinc-500">
        <div className="flex items-center gap-3">
          {quickActions.map((action) => (
            <button
              key={action.id}
              className="flex items-center gap-2 rounded-full px-3 py-2 transition hover:bg-zinc-100"
            >
              <action.icon className={`size-5 ${action.color}`} />
              <span className="font-medium text-zinc-600">{action.label}</span>
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 rounded-full px-3 py-2 text-zinc-500 transition hover:bg-zinc-100">
          <MapPin className="size-5 text-sky-500" />
          <span>Check in</span>
        </button>
      </div>
    </section>
  );
}
