import { useEffect, useRef, useState } from 'react';
import type { Code } from '../content/lessons';
import { buildPreviewDocument } from '../utils/buildPreviewDocument';

interface Props {
  code: Code;
  runId: number;
  onErrors: (errors: string[]) => void;
  onStatus?: (status: 'running' | 'ready' | 'error') => void;
}

export default function PreviewFrame({ code, runId, onErrors, onStatus }: Props) {
  const frame = useRef<HTMLIFrameElement>(null);
  const latestCode = useRef(code);
  const [preview, setPreview] = useState({ doc: '', token: '' });

  useEffect(() => {
    latestCode.current = code;
  }, [code]);

  useEffect(() => {
    if (runId === 0) return;
    const token = crypto.randomUUID();
    let errors: string[] = [];
    onErrors([]);
    onStatus?.('running');

    const handler = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || !e.data ||
          e.data.source !== 'code-hanip' || e.data.token !== token) return;
      if (e.data.type === 'error' && typeof e.data.message === 'string') {
        errors = [...errors, e.data.message].slice(-20);
        onErrors(errors);
        onStatus?.('error');
      } else if (e.data.type === 'ready') {
        onStatus?.(errors.length ? 'error' : 'ready');
      }
    };
    window.addEventListener('message', handler);
    setPreview({ doc: buildPreviewDocument(latestCode.current, token), token });
    return () => window.removeEventListener('message', handler);
  }, [runId, onErrors, onStatus]);

  return (
    <iframe
      ref={frame}
      key={preview.token}
      className="preview"
      title="실행 결과 미리보기"
      sandbox="allow-scripts"
      srcDoc={preview.doc || '<p style="font-family:sans-serif;color:#5B6474">실행 버튼을 누르면 결과가 여기에 보여요.</p>'}
    />
  );
}
