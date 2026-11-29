import { describe, expect, it } from 'vitest';
import { lessons } from '../src/content/lessons';
import { validateLesson } from '../src/utils/validateLesson';
import { buildPreviewDocument } from '../src/utils/buildPreviewDocument';
import { runInNewContext } from 'node:vm';

describe('lessons', () => {
  it('has at least 25 lessons with unique ids', () => {
    expect(lessons.length).toBeGreaterThanOrEqual(25);
    expect(new Set(lessons.map((l) => l.id)).size).toBe(lessons.length);
  });

  it('fails the initial code of every lesson', () => {
    for (const l of lessons) expect(validateLesson(l, l.initial).ok, l.id).toBe(false);
  });

  it('passes a correct heading solution', () => {
    const l = lessons.find((x) => x.id === 'html-heading')!;
    expect(validateLesson(l, { ...l.initial, html: '<h1>안녕</h1>' }).ok).toBe(true);
  });

  it('passes a correct flexbox solution', () => {
    const l = lessons.find((x) => x.id === 'css-flex')!;
    const r = validateLesson(l, { ...l.initial, css: '.row { display: flex; gap: 8px; }' });
    expect(r.ok).toBe(true);
  });

  it('validates responsive CSS, list loops, and form handling', () => {
    const responsive = lessons.find((l) => l.id === 'css-responsive')!;
    expect(validateLesson(responsive, {
      ...responsive.initial,
      css: '@media (max-width: 600px) { .card { font-size: 14px; } }',
    }).ok).toBe(true);

    const loop = lessons.find((l) => l.id === 'js-array-loop')!;
    expect(validateLesson(loop, {
      ...loop.initial,
      js: 'const fruits = ["사과", "배"]; for (const fruit of fruits) { const li = document.createElement("li"); li.textContent = fruit; document.querySelector("#list").appendChild(li); }',
    }).ok).toBe(true);

    const form = lessons.find((l) => l.id === 'js-form-input')!;
    expect(validateLesson(form, {
      ...form.initial,
      js: 'form.addEventListener("submit", (event) => { event.preventDefault(); out.textContent = name.value; });',
    }).ok).toBe(true);
  });

  it('accepts a valid solution for every lesson', () => {
    const solutions: Record<string, Partial<{ html: string; css: string; js: string }>> = {
      'html-heading': { html: '<h1>안녕</h1>' },
      'html-paragraph-link': { html: '<p>내 소개</p><a href="https://example.com">사이트</a>' },
      'html-list': { html: '<ul><li>사과</li><li>배</li><li>포도</li></ul>' },
      'html-image': { html: '<main><img src="data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=" alt="샘플 이미지"></main>' },
      'html-form': { html: '<label>이름 <input type="text"></label><button>보내기</button>' },
      'html-semantic': { html: '<header><h1>제목</h1></header><main>본문</main><footer>바닥글</footer>' },
      'html-table': { html: '<table><tr><th>요일</th><td>월요일</td></tr></table>' },
      'html-details': { html: '<details><summary>질문</summary>답변 내용</details>' },
      'css-color-size': { css: 'h1 { color: tomato; font-size: 40px; }' },
      'css-box': { css: '.box { padding: 16px; margin: 8px; border: 1px solid; }' },
      'css-selector': { css: '.note { color: teal; } #title { font-weight: bold; }' },
      'css-flex': { css: '.row { display: flex; gap: 8px; }' },
      'css-responsive': { css: '@media (max-width: 600px) { .card { font-size: 14px; } }' },
      'css-grid': { css: '.cards { display: grid; grid-template-columns: repeat(2, 1fr); gap: 12px; }' },
      'css-hover': { css: 'button:hover { background-color: teal; }' },
      'css-position': { css: '.menu { position: sticky; top: 0; }' },
      'js-variable': { js: 'const name = "민지"; document.querySelector("#out").textContent = name;' },
      'js-if': { js: 'const score = 80; if (score >= 60) { document.querySelector("#out").textContent = "통과"; } else { document.querySelector("#out").textContent = "다시 도전"; }' },
      'js-function': { js: 'function add(a, b) { return a + b; }\ndocument.querySelector("#out").textContent = add(2, 3);' },
      'js-event': { js: 'document.querySelector("#btn").addEventListener("click", () => { document.querySelector("#out").textContent = "눌렀어요"; });' },
      'js-array-loop': { js: 'const fruits = ["사과", "배", "포도"]; const list = document.querySelector("#list"); for (const fruit of fruits) { const item = document.createElement("li"); item.textContent = fruit; list.appendChild(item); }' },
      'js-form-input': { js: 'document.querySelector("#form").addEventListener("submit", (event) => { event.preventDefault(); document.querySelector("#out").textContent = document.querySelector("#name").value; });' },
      'js-object': { js: 'const person = { name: "지우" }; document.querySelector("#out").textContent = person.name;' },
      'js-counter': { js: 'let count = 0; document.querySelector("#add").addEventListener("click", () => { count += 1; document.querySelector("#count").textContent = count; });' },
      'js-array-filter': { js: 'const values = [12, 5, 20]; const result = values.filter((value) => value >= 10).map(String); document.querySelector("#out").textContent = result.join(", ");' },
    };

    expect(Object.keys(solutions).sort()).toEqual(lessons.map((lesson) => lesson.id).sort());
    for (const [id, solution] of Object.entries(solutions)) {
      const lesson = lessons.find((item) => item.id === id)!;
      expect(validateLesson(lesson, { ...lesson.initial, ...solution }).ok, id).toBe(true);
    }
  });
});

describe('buildPreviewDocument', () => {
  it('reports console errors with the current run token before reporting readiness', () => {
    const messages: { type: string; token: string; message?: string }[] = [];
    const events: Record<string, () => void> = {};
    const context = {
      parent: { postMessage: (message: typeof messages[number]) => messages.push(message) },
      window: {
        addEventListener: (name: string, listener: () => void) => { events[name] = listener; },
      },
      console: { error: () => {} },
      setTimeout: (callback: () => void) => callback(),
    };
    const doc = buildPreviewDocument({ html: '', css: '', js: 'console.error("first"); console.error("second");' }, 'run-2');
    const scripts = [...doc.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    for (const script of scripts) runInNewContext(script[1], context);
    events.load();

    expect(messages).toEqual([
      { source: 'code-hanip', token: 'run-2', type: 'error', message: 'first' },
      { source: 'code-hanip', token: 'run-2', type: 'error', message: 'second' },
      { source: 'code-hanip', token: 'run-2', type: 'ready' },
    ]);
  });

  it('installs the error bridge before executing inline HTML scripts', () => {
    const messages: { message: string }[] = [];
    const doc = buildPreviewDocument({ html: '<script>console.error("inline HTML error")</script>', css: '', js: '' });
    const context = {
      parent: { postMessage: (message: typeof messages[number]) => messages.push(message) },
      window: { addEventListener: () => {} },
      console: { error: () => {} },
    };
    for (const script of doc.matchAll(/<script>([\s\S]*?)<\/script>/g)) {
      runInNewContext(script[1], context);
    }
    expect(messages.map((message) => message.message)).toEqual(['inline HTML error']);
  });

  it('includes user code and the error bridge', () => {
    const doc = buildPreviewDocument({ html: '<p>x</p>', css: 'p{color:red}', js: 'foo()' });
    expect(doc).toContain('<p>x</p>');
    expect(doc).toContain('p{color:red}');
    expect(doc).toContain('code-hanip');
    expect(doc).toContain('foo()');
  });

  it('does not let user js break out of its script tag', () => {
    const doc = buildPreviewDocument({ html: '', css: '', js: 'var a="</script><b>"' });
    expect(doc).not.toContain('</script><b>');
  });
});
