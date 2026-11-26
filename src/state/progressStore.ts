// 요구사항에 따라 진행 상태는 브라우저 메모리에서만 유지합니다.
let completed = new Set<string>();
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((l) => l());
}

export const progressStore = {
  isCompleted: (id: string) => completed.has(id),
  complete(id: string) {
    completed = new Set(completed).add(id);
    notify();
  },
  all: () => completed,
  reset() {
    completed = new Set();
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
