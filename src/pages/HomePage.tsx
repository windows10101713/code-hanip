import { Link } from 'react-router-dom';
import { lessons, tracks } from '../content/lessons';
import { percent } from '../state/progressStore';
import { useCompleted } from '../state/useCompleted';

export function statusOf(index: number, done: Set<string>) {
  if (done.has(lessons[index].id)) return '완료';
  if (index === 0 || done.has(lessons[index - 1].id)) return '진행 가능';
  return '잠김';
}

export default function HomePage() {
  const done = useCompleted();
  const pct = percent(done.size, lessons.length);
  const nextIndex = lessons.findIndex((l) => !done.has(l.id));
  const next = nextIndex === -1 ? null : lessons[nextIndex];

  return (
    <>
      <section className="hero">
        <h1>브라우저만 있으면 시작할 수 있어요</h1>
        <p>HTML, CSS, JavaScript를 짧은 레슨으로 배우고 코드를 고치며 결과를 바로 확인해 보세요.</p>
        <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="전체 진행률">
          <span style={{ width: `${pct}%` }} />
        </div>
        <p className="muted">전체 진행률 {pct}% · {done.size}/{lessons.length}개 완료</p>
        <div className="row">
          {next ? (
            <Link className="btn primary" to={`/lessons/${next.id}`}>{done.size ? '이어서 학습하기' : '첫 레슨 시작'}</Link>
          ) : (
            <span className="badge">모든 레슨을 마쳤어요 🎉</span>
          )}
          <Link className="btn" to="/playground">자유롭게 코딩하기</Link>
        </div>
      </section>

      {tracks.map((track) => (
        <section key={track} aria-labelledby={`t-${track}`}>
          <h2 id={`t-${track}`}>{track}</h2>
          <div className="grid">
            {lessons.map((l, i) => {
              if (l.track !== track) return null;
              const s = statusOf(i, done);
              const body = (
                <>
                  <span className="badge">{i + 1}단계 · {s}</span>
                  <h3>{l.title}</h3>
                  <p className="muted">{l.goal}</p>
                </>
              );
              return s === '잠김' ? (
                <div key={l.id} className="card locked" aria-disabled="true">{body}</div>
              ) : (
                <Link key={l.id} to={`/lessons/${l.id}`} className="card">{body}</Link>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}
