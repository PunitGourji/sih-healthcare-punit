import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import Home from './pages/Home';
import Consultation from './pages/Consultation';
import Records from './pages/Records';
import PharmacyPage from './pages/Pharmacy';
import SymptomChecker from './pages/SymptomChecker';
import LanguageSwitcher from './components/LanguageSwitcher';

function App() {
  const { t } = useTranslation();
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Router>
      <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-gray-200' : 'bg-gray-50 text-gray-900'}`}>
        
        {/* Navbar */}
        <nav className={`shadow p-4 flex items-center justify-between ${darkMode ? 'bg-gray-800' : 'bg-white'}`}>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-3xl font-semibold">TeleMed</Link>
            <Link to="/consultation" className="text-xl">{t('consultation')}</Link>
            <Link to="/records" className="text-xl">{t('records')}</Link>
            <Link to="/pharmacy" className="text-xl">{t('pharmacy')}</Link>
            <Link to="/symptom-checker" className="text-xl">{t('symptom_checker')}</Link>
          </div>
          <div className="flex items-center gap-4">
            <LanguageSwitcher />
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 transition"
            >
              {darkMode ? '☀️ Light' : '🌙 Dark'}
            </button>
          </div>
        </nav>

        {/* Pages */}
        <main className="p-4 max-w-5xl mx-auto">
          <Routes>
            <Route path="/" element={<Home darkMode={darkMode} />} />
            <Route path="/consultation" element={<Consultation />} />
            <Route path="/records" element={<Records />} />
            <Route path="/pharmacy" element={<PharmacyPage />} />
            <Route path="/symptom-checker" element={<SymptomChecker />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
