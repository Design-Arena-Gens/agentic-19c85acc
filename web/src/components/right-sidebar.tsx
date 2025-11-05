'use client';

import { Flame, TrendingUp } from "lucide-react";
import { Avatar } from "./avatar";
import { friends, marketplaceItems } from "../lib/mockData";

const trends = [
  { id: "trend-1", topic: "AI research", stat: "Trending · 89K Talking" },
  { id: "trend-2", topic: "DesignOps", stat: "Popular · 41K Talking" },
  { id: "trend-3", topic: "Morning Routines", stat: "For you · 18K Posts" }
];

export function RightSidebar() {
  return (
    <aside className="sticky top-20 hidden h-[calc(100vh-5rem)] w-80 flex-col gap-4 overflow-y-auto px-3 pb-16 xl:flex">
      <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow">
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-500">Sponsored</h2>
          <TrendingUp className="size-4 text-zinc-300" />
        </header>
        <div className="space-y-3">
          {marketplaceItems.map((item) => (
            <article
              key={item.id}
              className="overflow-hidden rounded-2xl border border-zinc-100 bg-zinc-50 transition hover:-translate-y-1 hover:border-zinc-200 hover:shadow-card"
            >
              <div
                className="h-32 w-full bg-center"
                style={{ backgroundImage: item.image }}
              />
              <div className="space-y-1 p-4 text-sm">
                <h3 className="font-semibold text-zinc-800">{item.title}</h3>
                <p className="text-facebook-blue font-semibold">{item.price}</p>
                <p className="text-xs text-zinc-500">{item.location}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow">
        <header className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-zinc-500">Contacts</h2>
          <span className="text-xs text-zinc-400">Active Now</span>
        </header>
        <ul className="space-y-2">
          {friends.map((friend) => (
            <li key={friend.id}>
              <button className="flex w-full items-center gap-3 rounded-xl px-2 py-2 text-sm text-zinc-600 transition hover:bg-zinc-100">
                <Avatar user={friend} size="sm" showPresence />
                <span className="font-medium text-zinc-700">{friend.name}</span>
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section className="rounded-2xl border border-zinc-200 bg-white p-4 shadow">
        <header className="mb-3 flex items-center gap-2 text-sm font-semibold text-zinc-500">
          <Flame className="size-4 text-amber-500" />
          Trends for you
        </header>
        <ul className="space-y-3 text-sm text-zinc-600">
          {trends.map((trend) => (
            <li key={trend.id} className="rounded-xl px-3 py-2 transition hover:bg-zinc-100">
              <p className="font-semibold text-zinc-800">#{trend.topic}</p>
              <p className="text-xs text-zinc-500">{trend.stat}</p>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
