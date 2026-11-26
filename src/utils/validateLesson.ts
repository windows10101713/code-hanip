import type { Code, Lesson } from '../content/lessons';

export interface Validation {
  ok: boolean;
  message: string;
}

export function validateLesson(lesson: Lesson, code: Code): Validation {
  for (const rule of lesson.rules) {
    if (!new RegExp(rule.pattern, rule.flags ?? 'i').test(code[rule.target])) {
      return { ok: false, message: rule.fail };
    }
  }
  return { ok: true, message: lesson.success };
}
