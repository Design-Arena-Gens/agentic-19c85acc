'use client';

import {
  Bookmark,
  Ellipsis,
  Heart,
  Laugh,
  MessageCircle,
  Share2,
  ThumbsUp
} from "lucide-react";
import { Avatar } from "./avatar";
import type { Post } from "../lib/mockData";
import { clsx } from "clsx";

type PostCardProps = {
  post: Post;
};

export function PostCard({ post }: PostCardProps) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white shadow transition hover:shadow-card">
      <header className="flex items-start justify-between p-4">
        <div className="flex items-center gap-3">
          <Avatar user={post.author} showPresence size="md" />
          <div>
            <p className="text-sm font-semibold text-zinc-800">{post.author.name}</p>
            <p className="text-xs text-zinc-500">{post.timestamp} · Public</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-zinc-400">
          <button className="rounded-full p-2 hover:bg-zinc-100">
            <Bookmark className="size-4" />
          </button>
          <button className="rounded-full p-2 hover:bg-zinc-100">
            <Ellipsis className="size-4" />
          </button>
        </div>
      </header>
      <div className="px-4 pb-4 text-sm text-zinc-700">{post.content}</div>
      {post.media && (
        <div
          className={clsx(
            "mx-4 rounded-2xl bg-zinc-100",
            "h-64 overflow-hidden border border-zinc-100"
          )}
          style={{ backgroundImage: post.media }}
        >
          <div className="flex h-full items-end bg-gradient-to-t from-black/60 to-transparent p-6 text-white">
            <div>
              <p className="text-lg font-semibold drop-shadow">Highlight from {post.author.name}</p>
              <p className="text-sm text-zinc-200 drop-shadow">
                Captured moments from the day — imagined visuals.
              </p>
            </div>
          </div>
        </div>
      )}
      <footer className="px-4 pb-2">
        <div className="flex items-center justify-between py-3 text-xs text-zinc-500">
          <div className="flex items-center gap-1">
            <span className="flex size-6 items-center justify-center rounded-full bg-facebook-blue text-white">
              <ThumbsUp className="size-3" />
            </span>
            <span className="font-semibold text-zinc-600">
              {post.reactions.like + post.reactions.love + post.reactions.care}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span>{post.reactions.comments} comments</span>
            <span>{post.reactions.shares} shares</span>
          </div>
        </div>
        <div className="flex items-center justify-between border-t py-2 text-sm font-semibold text-zinc-500">
          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2 transition hover:bg-zinc-100">
            <ThumbsUp className="size-4" />
            Like
          </button>
          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2 transition hover:bg-zinc-100">
            <MessageCircle className="size-4" />
            Comment
          </button>
          <button className="flex flex-1 items-center justify-center gap-2 rounded-xl py-2 transition hover:bg-zinc-100">
            <Share2 className="size-4" />
            Share
          </button>
        </div>
        {post.comments.length > 0 && (
          <ul className="space-y-3 border-t py-3">
            {post.comments.map((comment) => (
              <li key={comment.id} className="flex gap-3">
                <Avatar user={comment.author} size="sm" />
                <div className="flex-1">
                  <div className="inline-flex rounded-2xl bg-zinc-100 px-3 py-2 text-sm text-zinc-700">
                    <span className="font-semibold text-zinc-800">{comment.author.name}</span>
                    <span className="ml-2">{comment.message}</span>
                  </div>
                  <div className="mt-1 flex items-center gap-4 text-xs text-zinc-500">
                    <button className="font-semibold hover:underline">Like</button>
                    <button className="font-semibold hover:underline">Reply</button>
                    <span>{comment.timestamp}</span>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}
        <div className="flex items-center gap-2 border-t pt-3">
          <Avatar user={post.author} size="sm" />
          <input
            className="flex-1 rounded-full bg-zinc-100 px-4 py-2 text-sm text-zinc-600 outline-none transition focus:bg-zinc-200"
            placeholder="Write a comment..."
          />
          <div className="flex gap-2 text-zinc-400">
            <ThumbsUp className="size-4" />
            <Heart className="size-4" />
            <Laugh className="size-4" />
          </div>
        </div>
      </footer>
    </article>
  );
}
