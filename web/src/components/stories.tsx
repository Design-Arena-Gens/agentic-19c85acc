'use client';

import { Plus } from "lucide-react";
import { stories, currentUser } from "../lib/mockData";
import { Avatar } from "./avatar";

export function Stories() {
  return (
    <section className="flex w-full gap-3 overflow-x-auto pb-2">
      <div className="group relative h-48 w-32 shrink-0 cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow transition hover:-translate-y-1 hover:shadow-card">
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-100 via-white to-white" />
        <div className="relative flex h-full flex-col items-center justify-between py-4">
          <Avatar user={currentUser} size="lg" />
          <div className="flex flex-col items-center gap-2">
            <span className="flex size-10 items-center justify-center rounded-full bg-facebook-blue text-white shadow-card transition group-hover:scale-105">
              <Plus className="size-5" />
            </span>
            <p className="text-xs font-semibold text-zinc-700">Create story</p>
          </div>
        </div>
      </div>
      {stories.map((story) => (
        <article
          key={story.id}
          className="relative h-48 w-32 shrink-0 overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow transition hover:-translate-y-1 hover:shadow-card"
          style={{ backgroundImage: story.background }}
        >
          <div className="absolute inset-0 bg-story-gradient" />
          <div className="relative flex h-full flex-col justify-between p-4">
            <Avatar user={story.author} size="sm" className="ring-2 ring-facebook-blue" />
            <p className="text-sm font-semibold text-white drop-shadow">{story.author.name}</p>
          </div>
        </article>
      ))}
    </section>
  );
}
