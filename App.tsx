
import React from 'react';
import { HashRouter, Route, Routes } from 'react-router-dom';
import ImpactList from './pages/ImpactList';
import Settings from './pages/Settings';
import NotFound from './pages/NotFound';
import Header from './components/Header';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="flex flex-col h-screen bg-slate-50">
        <Header />
        <main className="flex-grow overflow-y-auto">
          <Routes>
            <Route path="/" element={<ImpactList />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
