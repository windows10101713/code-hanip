import { useCallback, useState } from 'react';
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
  const onErrors = useCallback((e: string[]) => setErrors(e), []);

  return (
    <>
      <div className="lesson-head">
        <h1>자유 코드 놀이터</h1>
        <p className="muted">HTML, CSS, JS를 자유롭게 작성하고 실행해 보세요. 오류는 바로 아래에 보여 줘요.</p>
      </div>
      <section className="card" aria-label="코드 편집기">
        <CodeEditor code={code} tab={tab} onTab={setTab} onChange={setCode} />
        <div className="row actions">
          <button className="btn primary" onClick={() => setRunId((n) => n + 1)}>실행</button>
          <button className="btn" onClick={() => { setCode(starter); setErrors([]); setRunId((n) => n + 1); }}>초기화</button>
        </div>
      </section>
      <section className="card" aria-label="실행 결과">
        <h2>결과</h2>
        <PreviewFrame code={code} runId={runId} onErrors={onErrors} />
        <div role="status" aria-live="polite">
          {errors.length > 0 ? (
            <div className="alert error">⚠ 오류: {errors[0]}</div>
          ) : (
            <div className="alert ok">✔ 오류 없이 실행됐어요.</div>
          )}
        </div>
      </section>
    </>
  );
}
