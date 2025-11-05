"use client";

import { useMemo, useState } from "react";
import { TopBar } from "../components/top-bar";
import { LeftSidebar } from "../components/left-sidebar";
import { RightSidebar } from "../components/right-sidebar";
import { Stories } from "../components/stories";
import { Composer } from "../components/composer";
import { Feed } from "../components/feed";
import { currentUser, friends } from "../lib/mockData";
import { Avatar } from "../components/avatar";

const filters = ["All posts", "Favorites", "Friends", "Market", "Video"];

export default function Page() {
  const [activeFilter, setActiveFilter] = useState(filters[0]);
  const [isMessagingOpen, setIsMessagingOpen] = useState(true);

  const filteredFriends = useMemo(
    () => friends.filter((friend) => friend.isOnline),
    []
  );

  return (
    <div className="min-h-screen bg-[#f0f2f5]">
      <TopBar />
      <main className="mx-auto flex max-w-[1400px] justify-between gap-6 px-4 pt-6">
        <LeftSidebar />
        <div className="flex min-w-0 flex-1 flex-col gap-4 pb-20">
          <section className="rounded-2xl border border-zinc-200 bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-rose-500/10 p-6 shadow">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-sm text-zinc-500">Welcome back</p>
                <h1 className="text-2xl font-semibold text-zinc-900">
                  {currentUser.name.split(" ")[0]}, ready to share something new?
                </h1>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  {filteredFriends.slice(0, 4).map((friend) => (
                    <Avatar key={friend.id} user={friend} size="sm" showPresence />
                  ))}
                </div>
                <p className="text-sm text-zinc-600">
                  {filteredFriends.length} friends are online now.
                </p>
              </div>
            </div>
          </section>

          <Stories />
          <Composer />

          <section className="flex items-center justify-between rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-500 shadow">
            <div className="flex items-center gap-2 font-semibold text-zinc-700">
              Feed
            </div>
            <div className="flex gap-2">
              {filters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${
                    activeFilter === filter
                      ? "bg-facebook-blue text-white shadow"
                      : "bg-zinc-100 text-zinc-500 hover:bg-zinc-200"
                  }`}
                >
                  {filter}
                </button>
              ))}
            </div>
          </section>

          <Feed />
        </div>
        <RightSidebar />
      </main>

      <section
        className={`fixed bottom-4 right-4 z-50 w-80 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow transition-all ${
          isMessagingOpen ? "translate-y-0 opacity-100" : "translate-y-24 opacity-0"
        }`}
      >
        <header className="flex items-center justify-between bg-facebook-blue px-4 py-3 text-white">
          <div>
            <p className="text-sm font-semibold">Messenger</p>
            <p className="text-xs text-white/70">Stay in touch with your friends at light speed</p>
          </div>
          <button
            className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold text-white transition hover:bg-white/30"
            onClick={() => setIsMessagingOpen((value) => !value)}
          >
            {isMessagingOpen ? "Hide" : "Show"}
          </button>
        </header>
        <ul className="max-h-72 divide-y overflow-y-auto text-sm text-zinc-600">
          {filteredFriends.map((friend) => (
            <li key={friend.id} className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-50">
              <Avatar user={friend} size="sm" showPresence />
              <div>
                <p className="font-semibold text-zinc-800">{friend.name}</p>
                <p className="text-xs text-emerald-500">Active now</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
