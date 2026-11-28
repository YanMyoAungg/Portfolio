import { describe, expect, it } from 'vitest';
import {
  getAdjacentProjects,
  getAllProjects,
  getFeaturedProjects,
  getProjectBySlug,
} from './projects';

describe('projects', () => {
  it('returns all projects sorted by order', () => {
    const projects = getAllProjects();

    expect(projects.map((project) => project.slug)).toEqual([
      'journey-lms',
      'bcl-fish',
      'shay-saung',
      'rag-sourcebook',
      'bookmark-graveyard',
    ]);
  });

  it('returns only featured projects', () => {
    const projects = getFeaturedProjects();

    expect(projects.every((project) => project.featured)).toBe(true);
    expect(projects).toHaveLength(4);
  });

  it('returns a project by slug', () => {
    const project = getProjectBySlug('journey-lms');

    expect(project?.title).toBe('Journey LMS');
    expect(project?.tech).toContain('NestJS');
    expect(project?.content).toContain('## Overview');
  });

  it('returns null for an unknown slug', () => {
    expect(getProjectBySlug('does-not-exist')).toBeNull();
  });

  it('returns adjacent projects', () => {
    const middle = getAdjacentProjects('shay-saung');

    expect(middle.previous?.slug).toBe('bcl-fish');
    expect(middle.next?.slug).toBe('rag-sourcebook');

    const first = getAdjacentProjects('journey-lms');
    expect(first.previous).toBeNull();
    expect(first.next?.slug).toBe('bcl-fish');
  });
});
