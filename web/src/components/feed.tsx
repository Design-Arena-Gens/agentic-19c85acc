'use client';

import { posts } from "../lib/mockData";
import { PostCard } from "./post-card";

export function Feed() {
  return (
    <section className="flex flex-col gap-4">
      {posts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </section>
  );
}
