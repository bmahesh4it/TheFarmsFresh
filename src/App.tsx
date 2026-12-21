import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteContentProvider } from './context/SiteContentContext';
import { HomePage } from './pages/HomePage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { DynamicPage } from './pages/DynamicPage';
import { AdminStudioPage } from './pages/AdminStudioPage';

export function App() {
  return (
    <SiteContentProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/article/:slug" element={<ArticleDetailPage />} />
          <Route path="/page/:slug" element={<DynamicPage />} />
          <Route path="/admin" element={<AdminStudioPage />} />
        </Routes>
      </BrowserRouter>
    </SiteContentProvider>
  );
}

export default App;
