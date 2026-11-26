import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import CodeEditor from '../components/CodeEditor';
import PreviewFrame from '../components/PreviewFrame';
import { findLesson, lessons, type Code } from '../content/lessons';
import { progressStore } from '../state/progressStore';
import { useCompleted } from '../state/useCompleted';
import { validateLesson } from '../utils/validateLesson';

export default function LessonPage() {
  const { lessonId } = useParams();
  const lesson = findLesson(lessonId);
  if (!lesson) return <Navigate to="/" replace />;
  return <LessonView key={lesson.id} id={lesson.id} />;
}

function LessonView({ id }: { id: string }) {
  const lesson = findLesson(id)!;
  const index = lessons.indexOf(lesson);
  const done = useCompleted();
  const [code, setCode] = useState<Code>(lesson.initial);
  const [tab, setTab] = useState<keyof Code>(lesson.initial.html ? 'html' : 'html');
  const [runId, setRunId] = useState(0);
  const [errors, setErrors] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; message: string } | null>(null);
  const [hintCount, setHintCount] = useState(0);

  useEffect(() => {
    setRunId(1);
  }, []);

  const unlocked = index === 0 || done.has(lessons[index - 1].id);
  const next = lessons[index + 1];
  const onErrors = useCallback((e: string[]) => setErrors(e), []);

  if (!unlocked) {
    return (
      <section className="card">
        <h1>잠긴 레슨이에요</h1>
        <p>이전 레슨을 먼저 완료해 주세요.</p>
        <Link className="btn primary" to={`/lessons/${lessons[index - 1].id}`}>이전 레슨으로</Link>
      </section>
    );
  }

  const check = () => {
    setRunId((n) => n + 1);
    setFeedback(validateLesson(lesson, code));
  };

  const complete = () => {
    const v = validateLesson(lesson, code);
    setFeedback(v);
    if (v.ok) progressStore.complete(lesson.id);
  };

  return (
    <>
      <div className="lesson-head">
        <span className="badge">{lesson.track} · {index + 1}/{lessons.length}</span>
        <h1>{lesson.title}</h1>
      </div>

      <section className="card" aria-labelledby="goal">
        <h2 id="goal">오늘의 목표</h2>
        <p><strong>{lesson.goal}</strong></p>
        <p>{lesson.explain}</p>
        {lesson.hints.slice(0, hintCount).map((h, i) => (
          <p key={i} className="hint">💡 힌트 {i + 1}: {h}</p>
        ))}
        {hintCount < lesson.hints.length && (
          <button className="btn" onClick={() => setHintCount(hintCount + 1)}>
            힌트 {hintCount + 1} 보기
          </button>
        )}
      </section>

      <section className="card" aria-label="코드 편집기">
        <CodeEditor code={code} tab={tab} onTab={setTab} onChange={setCode} />
        <div className="row actions">
          <button className="btn primary" onClick={() => setRunId((n) => n + 1)}>실행</button>
          <button className="btn" onClick={check}>정답 확인</button>
          <button className="btn" onClick={() => { setCode(lesson.initial); setFeedback(null); }}>처음 코드로</button>
        </div>
      </section>

      <section className="card" aria-label="실행 결과">
        <h2>미리보기</h2>
        <PreviewFrame code={code} runId={runId} onErrors={onErrors} />
        <div role="status" aria-live="polite">
          {errors.length > 0 && <div className="alert error">⚠ 오류: {errors[0]}</div>}
          {feedback && (
            <div className={feedback.ok ? 'alert ok' : 'alert warn'}>
              {feedback.ok ? '✔ ' : '✖ '}{feedback.message}
            </div>
          )}
        </div>
        <div className="row actions">
          <button className="btn primary" onClick={complete}>
            {done.has(lesson.id) ? '완료됨 ✔' : '완료 표시'}
          </button>
          {next && done.has(lesson.id) ? (
            <Link className="btn" to={`/lessons/${next.id}`}>다음 레슨</Link>
          ) : (
            <button className="btn" disabled>다음 레슨</button>
          )}
        </div>
      </section>
    </>
  );
}
