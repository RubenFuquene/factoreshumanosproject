import { Route, Routes } from 'react-router-dom';
import DetailPage from '../pages/DetailPage';
import HomePage from '../pages/HomePage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/conceptos/:conceptSlug" element={<DetailPage />} />
    </Routes>
  );
}

export default AppRoutes;