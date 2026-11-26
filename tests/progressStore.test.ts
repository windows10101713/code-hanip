import { beforeEach, describe, expect, it } from 'vitest';
import { percent, progressStore } from '../src/state/progressStore';

describe('progressStore', () => {
  beforeEach(() => progressStore.reset());

  it('updates completed lessons in memory and notifies subscribers', () => {
    let updates = 0;
    const unsubscribe = progressStore.subscribe(() => updates++);

    progressStore.complete('html-heading');

    expect(progressStore.isCompleted('html-heading')).toBe(true);
    expect(progressStore.all().size).toBe(1);
    expect(updates).toBe(1);
    unsubscribe();
  });

  it('calculates empty and non-empty progress safely', () => {
    expect(percent(0, 0)).toBe(0);
    expect(percent(1, 16)).toBe(6);
  });
});
