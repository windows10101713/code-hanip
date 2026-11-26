import { Link, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import GlossaryPage from './pages/GlossaryPage';
import LessonPage from './pages/LessonPage';
import PlaygroundPage from './pages/PlaygroundPage';
import ProgressPage from './pages/ProgressPage';

function NotFound() {
  return (
    <section className="card">
      <h1>페이지를 찾을 수 없어요</h1>
      <Link className="btn primary" to="/">홈으로</Link>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/lessons/:lessonId" element={<LessonPage />} />
        <Route path="/glossary" element={<GlossaryPage />} />
        <Route path="/playground" element={<PlaygroundPage />} />
        <Route path="/progress" element={<ProgressPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
