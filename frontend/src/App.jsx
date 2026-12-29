import { Routes, Route } from 'react-router-dom';
import Taste from './pages/Taste.jsx';

export default function App() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-10">
      <Routes>
        <Route path="*" element={<Taste />} />
      </Routes>
    </main>
  );
}
