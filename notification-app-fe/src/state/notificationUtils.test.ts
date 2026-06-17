import { describe, expect, it } from 'vitest';
import { getTotalPages, toggleReadId } from './notificationUtils';

describe('read status logic', () => {
  it('adds and removes read ids without duplicates', () => {
    const marked = toggleReadId(['first'], 'second', true);
    const duplicate = toggleReadId(marked, 'second', true);
    const unmarked = toggleReadId(duplicate, 'first', false);

    expect(marked.sort()).toEqual(['first', 'second']);
    expect(duplicate.filter((id) => id === 'second')).toHaveLength(1);
    expect(unmarked).toEqual(['second']);
  });
});

describe('pagination logic', () => {
  it('calculates page counts with a minimum of one page', () => {
    expect(getTotalPages(0, 10)).toBe(1);
    expect(getTotalPages(1, 10)).toBe(1);
    expect(getTotalPages(25, 10)).toBe(3);
  });
});
