import { lessons } from '../content/lessons';

const storageKey = 'code-hanip.completed-lessons.v1';
const lessonIds = new Set(lessons.map((lesson) => lesson.id));
const listeners = new Set<() => void>();

function readCompleted(): Set<string> {
  try {
    const stored = globalThis.localStorage?.getItem(storageKey);
    if (stored === null || stored === undefined) return new Set();

    const parsed: unknown = JSON.parse(stored);
    if (!Array.isArray(parsed) || parsed.some((id) => typeof id !== 'string')) {
      console.error('저장된 학습 진도 형식이 올바르지 않습니다.');
      return new Set();
    }

    return new Set(parsed.filter((id: string) => lessonIds.has(id)));
  } catch (error) {
    console.error('학습 진도를 불러오지 못했습니다.', error);
    return new Set();
  }
}

let completed = readCompleted();

function persistCompleted() {
  try {
    globalThis.localStorage?.setItem(storageKey, JSON.stringify([...completed]));
  } catch (error) {
    console.error('학습 진도를 저장하지 못했습니다.', error);
  }
}

function notify() {
  listeners.forEach((l) => l());
}

export const progressStore = {
  isCompleted: (id: string) => completed.has(id),
  complete(id: string) {
    completed = new Set(completed).add(id);
    persistCompleted();
    notify();
  },
  all: () => completed,
  reset() {
    completed = new Set();
    persistCompleted();
    notify();
  },
  subscribe(l: () => void) {
    listeners.add(l);
    return () => listeners.delete(l);
  },
};

export function percent(done: number, total: number) {
  return total === 0 ? 0 : Math.round((done / total) * 100);
}
