import { useSyncExternalStore } from 'react';
import { progressStore } from '../state/progressStore';

export function useCompleted() {
  return useSyncExternalStore(progressStore.subscribe, progressStore.all);
}
