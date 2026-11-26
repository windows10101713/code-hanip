import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { percent, progressStore } from '../src/state/progressStore';

class MemoryStorage implements Storage {
  private values = new Map<string, string>();

  get length() {
    return this.values.size;
  }

  clear() {
    this.values.clear();
  }

  getItem(key: string) {
    return this.values.get(key) ?? null;
  }

  key(index: number) {
    return [...this.values.keys()][index] ?? null;
  }

  removeItem(key: string) {
    this.values.delete(key);
  }

  setItem(key: string, value: string) {
    this.values.set(key, String(value));
  }
}

const storageKey = 'code-hanip.completed-lessons.v1';

describe('progressStore', () => {
  beforeEach(() => {
    vi.stubGlobal('localStorage', new MemoryStorage());
    progressStore.reset();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('updates and persists completed lessons and notifies subscribers', () => {
    let updates = 0;
    const unsubscribe = progressStore.subscribe(() => updates++);

    progressStore.complete('html-heading');

    expect(progressStore.isCompleted('html-heading')).toBe(true);
    expect(progressStore.all().size).toBe(1);
    expect(globalThis.localStorage.getItem(storageKey)).toBe('["html-heading"]');
    expect(updates).toBe(1);
    unsubscribe();
  });

  it('restores valid completed lesson ids after the store reloads', async () => {
    progressStore.complete('html-heading');
    globalThis.localStorage.setItem(storageKey, JSON.stringify(['html-heading', 'unknown-lesson']));

    vi.resetModules();
    const { progressStore: restoredStore } = await import('../src/state/progressStore');

    expect(restoredStore.all()).toEqual(new Set(['html-heading']));
  });

  it('logs malformed saved progress and starts with an empty set', async () => {
    globalThis.localStorage.setItem(storageKey, '{invalid');
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    vi.resetModules();
    const { progressStore: restoredStore } = await import('../src/state/progressStore');

    expect(restoredStore.all()).toEqual(new Set());
    expect(error).toHaveBeenCalledWith('학습 진도를 불러오지 못했습니다.', expect.any(SyntaxError));
  });

  it('calculates empty and non-empty progress safely', () => {
    expect(percent(0, 0)).toBe(0);
    expect(percent(1, 16)).toBe(6);
  });
});
