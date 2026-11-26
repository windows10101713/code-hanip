import { useState } from 'react';
import { Link } from 'react-router-dom';
import { lessons, tracks } from '../content/lessons';
import { percent } from '../state/progressStore';
import { useCompleted } from '../state/useCompleted';
import { statusOf } from './HomePage';

type Filter = '전체' | '진행 가능' | '완료';
const filters: Filter[] = ['전체', '진행 가능', '완료'];

export default function ProgressPage() {
  const done = useCompleted();
  const [filter, setFilter] = useState<Filter>('전체');
  const pct = percent(done.size, lessons.length);
  const rows = lessons
    .map((l, i) => ({ l, i, s: statusOf(i, done) }))
    .filter((r) => filter === '전체' || r.s === filter);

  return (
    <>
      <section className="hero">
        <h1>나의 진행 현황</h1>
        <div className="bar" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label="전체 진행률">
          <span style={{ width: `${pct}%` }} />
        </div>
        <p className="muted">전체 {lessons.length}개 중 {done.size}개 완료 ({pct}%)</p>
      </section>

      <div className="grid">
        {tracks.map((t) => {
          const all = lessons.filter((l) => l.track === t);
          const d = all.filter((l) => done.has(l.id)).length;
          return (
            <article key={t} className="card">
              <span className="badge">{t}</span>
              <h2>{d} / {all.length} 완료</h2>
            </article>
          );
        })}
      </div>

      <div className="tabs" role="tablist" aria-label="상태 필터">
        {filters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className="tab" onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>

      {rows.length === 0 ? (
        <div className="card empty">
          <p>아직 해당하는 레슨이 없어요. 첫 레슨을 시작해 보세요.</p>
          <Link className="btn primary" to="/lessons/html-heading">첫 레슨 시작</Link>
        </div>
      ) : (
        <ul className="list">
          {rows.map(({ l, i, s }) => (
            <li key={l.id} className="card item">
              <div>
                <strong>{i + 1}. {l.title}</strong>
                <div className="muted">{l.track}</div>
              </div>
              {s === '잠김' ? <span className="badge">잠김</span> : <Link className="badge link" to={`/lessons/${l.id}`}>{s}</Link>}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
