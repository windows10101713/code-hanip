import type { Code } from '../content/lessons';

// iframe 안의 오류를 부모로 전달하는 스크립트 (sandbox, same-origin 없음 → postMessage 사용)
function bridge(token: string) {
  return `
(function(){
  function send(m){ parent.postMessage({ source: 'code-hanip', token: ${JSON.stringify(token)}, type: 'error', message: String(m) }, '*'); }
  window.onerror = function(msg, _s, line){ send(msg + (line ? ' (줄 ' + line + ')' : '')); return true; };
  window.addEventListener('unhandledrejection', function(e){ send('처리되지 않은 Promise 오류: ' + (e.reason && e.reason.message || e.reason)); });
  var ce = console.error;
  console.error = function(){ send(Array.prototype.join.call(arguments, ' ')); ce.apply(console, arguments); };
  window.addEventListener('load', function(){
    setTimeout(function(){ parent.postMessage({ source: 'code-hanip', token: ${JSON.stringify(token)}, type: 'ready' }, '*'); }, 0);
  });
})();`;
}

const escapeScript = (s: string) => s.replace(/<\/script/gi, '<\\/script');

export function buildPreviewDocument(code: Code, token = ''): string {
  return `<!doctype html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><script>${bridge(token)}<\/script><style>body{font-family:system-ui,sans-serif;margin:12px}</style><style>${code.css.replace(/<\/style/gi, '')}</style></head><body>${code.html}<script>${escapeScript(code.js)}\n<\/script></body></html>`;
}
