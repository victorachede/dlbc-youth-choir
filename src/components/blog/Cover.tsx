/* eslint-disable @next/next/no-img-element */
import type { Post } from '@/lib/blog'

/** A post's picture: the uploaded photo if it has one, else its drawing. */
export default function Cover({ post, className = '' }: { post: Pick<Post, 'art' | 'photo_url'>; className?: string }) {
  if (post.photo_url) return <img src={post.photo_url} alt="" className={`w-full aspect-[4/3] object-cover ${className}`} />
  return <img src={`/illustrations/${post.art}.svg`} alt="" className={`w-full aspect-[420/340] object-contain p-4 ${className}`} />
}
