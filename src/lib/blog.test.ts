import { describe, expect, it } from 'vitest';
import {
  formatDate,
  getAdjacentPosts,
  getAllPosts,
  getPostBySlug,
} from './blog';

describe('blog', () => {
  it('returns published posts sorted newest first', () => {
    const posts = getAllPosts();

    expect(posts.map((post) => post.slug)).toEqual([
      'rag-sourcebook',
      'multi-tenant-isolation',
      'bookmark-graveyard',
    ]);
  });

  it('includes drafts when explicitly requested', () => {
    const posts = getAllPosts({ includeDrafts: true });

    expect(posts.map((post) => post.slug)).toContain('draft-example');
  });

  it('does not return a draft by default', () => {
    expect(getPostBySlug('draft-example')).toBeNull();
  });

  it('returns a draft when explicitly requested', () => {
    expect(getPostBySlug('draft-example', { includeDrafts: true })?.title).toBe(
      'Draft Notes on Type-Safe APIs'
    );
  });

  it('adds reading time', () => {
    const post = getPostBySlug('rag-sourcebook');

    expect(post?.readingTime).toMatch(/min read/);
  });

  it('returns adjacent posts', () => {
    const adjacent = getAdjacentPosts('multi-tenant-isolation');

    expect(adjacent.previous?.slug).toBe('rag-sourcebook');
    expect(adjacent.next?.slug).toBe('bookmark-graveyard');
  });

  it('formats a date for display', () => {
    expect(formatDate('2026-11-29')).toBe('November 29, 2026');
  });
});
