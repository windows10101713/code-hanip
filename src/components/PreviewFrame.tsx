import { useEffect, useState } from 'react';
import type { Code } from '../content/lessons';
import { buildPreviewDocument } from '../utils/buildPreviewDocument';

interface Props {
  code: Code;
  runId: number;
  onErrors: (errors: string[]) => void;
}

export default function PreviewFrame({ code, runId, onErrors }: Props) {
  const [doc, setDoc] = useState('');

  useEffect(() => {
    if (runId === 0) return;
    onErrors([]);
    setDoc(buildPreviewDocument(code));
    // 실행 버튼(runId)을 누를 때만 갱신
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [runId]);

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e.data && e.data.source === 'code-hanip') {
        onErrors([String(e.data.message)]);
      }
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, [onErrors]);

  return (
    <iframe
      className="preview"
      title="실행 결과 미리보기"
      sandbox="allow-scripts"
      srcDoc={doc || '<p style="font-family:sans-serif;color:#5B6474">실행 버튼을 누르면 결과가 여기에 보여요.</p>'}
    />
  );
}
