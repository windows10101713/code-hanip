import { useState } from 'react';
import { glossaryCategories, searchGlossary, type GlossaryCategory } from '../content/glossary';

export default function GlossaryPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<GlossaryCategory>('전체');
  const results = searchGlossary(query, category);

  return (
    <>
      <section className="hero">
        <span className="badge">HTML · CSS · JavaScript</span>
        <h1>웹 개발 용어 사전</h1>
        <p className="muted">헷갈리는 용어를 검색하고 짧은 예제로 확인해 보세요.</p>
        <label className="glossary-search">
          <span>용어 검색</span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="예: flex, 태그, 배열"
          />
        </label>
      </section>

      <section aria-label="용어 목록">
        <div className="glossary-filters" aria-label="과목별 필터">
          {glossaryCategories.map((item) => (
            <button
              key={item}
              type="button"
              className="btn glossary-filter"
              aria-pressed={category === item}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
          <span className="muted glossary-count" aria-live="polite">
            {results.length}개 용어
          </span>
        </div>

        {results.length === 0 ? (
          <div className="card empty">
            <h2>검색 결과가 없어요</h2>
            <p className="muted">다른 단어로 검색하거나 과목 필터를 바꿔 보세요.</p>
          </div>
        ) : (
          <div className="grid glossary-grid">
            {results.map((entry) => (
              <article className="card glossary-entry" key={entry.term}>
                <span className="badge">{entry.group}</span>
                <h2>{entry.term}</h2>
                <p>{entry.definition}</p>
                <code className="glossary-example">{entry.example}</code>
              </article>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
