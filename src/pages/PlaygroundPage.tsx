import { useCallback, useEffect, useState } from 'react';
import CodeEditor from '../components/CodeEditor';
import PreviewFrame from '../components/PreviewFrame';
import type { Code } from '../content/lessons';

const starter: Code = {
  html: '<h1 id="title">나만의 페이지</h1>\n<button id="btn">눌러 보기</button>',
  css: 'h1 { color: #0F766E; }\nbutton { padding: 10px 16px; }',
  js: 'document.getElementById("btn").addEventListener("click", () => {\n  document.getElementById("title").textContent = "클릭했어요!";\n});',
};

export default function PlaygroundPage() {
  const [code, setCode] = useState<Code>(starter);
  const [tab, setTab] = useState<keyof Code>('html');
  const [runId, setRunId] = useState(1);
  const [errors, setErrors] = useState<string[]>([]);
  const [autoRun, setAutoRun] = useState(false);
  const [composing, setComposing] = useState(false);
  const [status, setStatus] = useState<'running' | 'ready' | 'error'>('running');
  const onErrors = useCallback((e: string[]) => setErrors(e), []);
  const onStatus = useCallback((next: 'running' | 'ready' | 'error') => setStatus(next), []);

  useEffect(() => {
    if (!autoRun || composing) return;
    const timer = window.setTimeout(() => setRunId((n) => n + 1), 600);
    return () => window.clearTimeout(timer);
  }, [code, autoRun, composing]);

  return (
    <>
      <div className="lesson-head">
        <h1>자유 코드 놀이터</h1>
        <p className="muted">HTML, CSS, JS를 자유롭게 작성하고 실행해 보세요. 오류는 바로 아래에 보여 줘요.</p>
      </div>
      <section className="card" aria-label="코드 편집기"
        onCompositionStart={() => setComposing(true)}
        onCompositionEnd={() => setComposing(false)}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
            e.preventDefault();
            setRunId((n) => n + 1);
          }
        }}>
        <CodeEditor code={code} tab={tab} onTab={setTab} onChange={setCode} />
        <label className="auto-run">
          <input type="checkbox" checked={autoRun} onChange={(e) => setAutoRun(e.target.checked)} />
          입력 후 자동 실행 (0.6초)
        </label>
        <p className="muted">Ctrl+Enter / ⌘+Enter로 실행할 수도 있어요.</p>
        <div className="row actions">
          <button className="btn primary" onClick={() => setRunId((n) => n + 1)}>실행</button>
          <button className="btn" onClick={() => { setCode(starter); setErrors([]); setRunId((n) => n + 1); }}>초기화</button>
        </div>
      </section>
      <section className="card" aria-label="실행 결과">
        <h2>결과</h2>
        <PreviewFrame code={code} runId={runId} onErrors={onErrors} onStatus={onStatus} />
        <div role="status" aria-live="polite">
          {errors.length > 0 ? (
            <div className="alert error"><strong>오류 {errors.length}개</strong>
              <ul>{errors.map((error, i) => <li key={i}>{error}</li>)}</ul>
            </div>
          ) : (
            <div className={status === 'ready' ? 'alert ok' : 'alert'}>
              {status === 'ready' ? '✔ 현재까지 감지된 JavaScript 오류가 없어요.' : '실행 중이에요…'}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
