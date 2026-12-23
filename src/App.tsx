import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { SiteLayout } from './components/SiteLayout';
import { LangProvider } from './i18n';
import { Home } from './pages/farmer/Home';
import {
  CalendarPage,
  CropsPage,
  GuidePage,
  GuidesPage,
  HelpPage,
  MspPage,
  NotFoundPage,
  SchemesPage,
} from './pages/farmer/InfoPages';

export default function App() {
  return (
    <LangProvider>
      <BrowserRouter>
        <Routes>
          <Route element={<SiteLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/crops" element={<CropsPage />} />
            <Route path="/calendar" element={<CalendarPage />} />
            <Route path="/schemes" element={<SchemesPage />} />
            <Route path="/msp" element={<MspPage />} />
            <Route path="/guides" element={<GuidesPage />} />
            <Route path="/guides/:id" element={<GuidePage />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </LangProvider>
  );
}
