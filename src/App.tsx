import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Unit1 } from './pages/Unit1';
import { Unit2 } from './pages/Unit2';
import { Unit3 } from './pages/Unit3';
import { Unit4 } from './pages/Unit4';
import { Unit5 } from './pages/Unit5';
import { Unit6 } from './pages/Unit6';

// Placeholder Pages
const UnitPlaceholder = ({ name }: { name: string }) => (
  <div className="p-8 text-center text-slate-500">
    <h2 className="text-2xl font-bold text-slate-300 mb-2">{name}</h2>
    <p>Visualization coming soon...</p>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="unit-1" element={<Unit1 />} /> {/* Changed from placeholder to Unit1 */}
          <Route path="unit-2" element={<Unit2 />} />
          <Route path="unit-3" element={<Unit3 />} />
          <Route path="unit-4" element={<Unit4 />} />
          <Route path="unit-5" element={<Unit5 />} />
          <Route path="unit-6" element={<Unit6 />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
