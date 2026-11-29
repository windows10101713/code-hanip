import { useRef } from 'react';
import type { Code } from '../content/lessons';

const tabs: { key: keyof Code; label: string }[] = [
  { key: 'html', label: 'HTML' },
  { key: 'css', label: 'CSS' },
  { key: 'js', label: 'JS' },
];

interface Props {
  code: Code;
  tab: keyof Code;
  onTab: (t: keyof Code) => void;
  onChange: (next: Code) => void;
}

export default function CodeEditor({ code, tab, onTab, onChange }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 :
      (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    onTab(tabs[n].key);
    refs.current[n]?.focus();
  };

  return (
    <div className="editor">
      <div className="tabs" role="tablist" aria-label="언어 선택">
        {tabs.map((t, i) => (
          <button
            key={t.key}
            ref={(el) => (refs.current[i] = el)}
            role="tab"
            id={`tab-${t.key}`}
            aria-selected={tab === t.key}
            aria-controls="editor-panel"
            tabIndex={tab === t.key ? 0 : -1}
            className="tab"
            onClick={() => onTab(t.key)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div id="editor-panel" role="tabpanel" aria-labelledby={`tab-${tab}`}>
        <textarea
          aria-label={`${tabs.find((t) => t.key === tab)?.label} 코드`}
          className="code-area"
          spellCheck={false}
          autoCapitalize="off"
          autoCorrect="off"
          value={code[tab]}
          onChange={(e) => onChange({ ...code, [tab]: e.target.value })}
        />
      </div>
    </div>
  );
}
