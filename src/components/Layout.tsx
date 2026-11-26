import { useState } from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';

export default function Layout() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <>
      <a className="skip" href="#main">본문으로 건너뛰기</a>
      <header className="site-header">
        <Link to="/" className="brand" onClick={close}>&lt;/&gt; 코드 한입</Link>
        <button
          className="menu-btn"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          {open ? '닫기' : '메뉴'}
        </button>
        <nav id="site-nav" className={open ? 'site-nav open' : 'site-nav'} aria-label="주요 메뉴">
          <NavLink to="/" end onClick={close}>홈</NavLink>
          <NavLink to="/lessons/html-heading" onClick={close}>레슨</NavLink>
          <NavLink to="/glossary" onClick={close}>용어 사전</NavLink>
          <NavLink to="/playground" onClick={close}>놀이터</NavLink>
          <NavLink to="/progress" onClick={close}>진행 현황</NavLink>
        </nav>
      </header>
      <main id="main"><Outlet /></main>
      <footer className="site-footer">코드 한입 · 초보자를 위한 웹 기초 학습</footer>
    </>
  );
}
