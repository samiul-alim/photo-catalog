import React from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router';
import { ToastContainer } from 'react-toastify';
import ROUTES from '../utils/routes';
import { Home, Upload, Catalog } from './';

const NAV_ITEMS = [
  { route: ROUTES.ROOT, label: 'Home' },
  { route: ROUTES.UPLOAD, label: 'Upload' },
  { route: ROUTES.CATALOG, label: 'Catalog' }
];

const App = () => {
  const { pathname } = useLocation();
  return (
    <div>
      <header className="nav">
        <ul>
          {NAV_ITEMS.map(({ route, label }) => (
            <li key={route} className={pathname === route ? 'active' : ''}><Link to={route}>{label}</Link></li>
          ))}
        </ul>
      </header>

      <main>
        <Routes>
          <Route path={ROUTES.ROOT} element={<Home />} />
          <Route path={ROUTES.UPLOAD} element={<Upload />} />
          <Route path={ROUTES.CATALOG} element={<Catalog />} />
          <Route path="*" element={<Navigate to={ROUTES.ROOT} replace />} />
        </Routes>
      </main>
      <ToastContainer theme="colored" />
    </div>
  );
};

export default App;
