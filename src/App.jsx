import { AppProvider, useApp } from './context/AppContext';
import Header from './components/Header';
import BottomNav from './components/BottomNav';
import BackButton from './components/BackButton';
import Chatbot from './components/Chatbot';
import ConfirmModal from './components/ConfirmModal';
import Login from './pages/Login';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import Detail from './pages/Detail';
import Compare from './pages/Compare';
import Partners from './pages/Partners';
import Booking from './pages/Booking';
import Tracking from './pages/Tracking';
import Sell from './pages/Sell';
import Parts from './pages/Parts';
import Calculator from './pages/Calculator';
import Guides from './pages/Guides';
import Profile from './pages/Profile';
import Favorites from './pages/Favorites';
import Charging from './pages/Charging';
import PartnerDetail from './pages/PartnerDetail';

// State-based routing (route object lives in AppContext) — deliberately
// simple and robust for this build: no router dependency, and a
// page refresh always lands on Home with preferences restored from storage.
const PAGES = {
  home: Home, catalog: Catalog, detail: Detail, compare: Compare,
  partners: Partners, booking: Booking,
  tracking: Tracking, sell: Sell, parts: Parts,
  calculator: Calculator, guides: Guides,
  profile: Profile, favorites: Favorites,
  charging: Charging, partner: PartnerDetail,
};

function Shell() {
  const { route, t, toast, goTab, user } = useApp();
  const Page = PAGES[route.name] || Home;

  // Login-first entry: until a session exists, the Login page is the whole
  // app. The session itself is restored from the guarded store, so a
  // refresh does not kick a signed-in user back here.
  if (!user) {
    return (
      <div className="app">
        <Login />
        {toast && <div className="toast" role="status">{toast}</div>}
      </div>
    );
  }

  return (
    <div className="app">
      <Header />
      {/* keyed by route so every page switch remounts and plays the
          page-enter transition defined in index.css */}
      <main key={route.name} className="page-shell">
        {/* global Back button: same spot at the top of the content area on
            every inner page; renders nothing on Home / at a tab root */}
        <BackButton />
        <Page key={route.name + JSON.stringify(route.params)} />
      </main>
      <footer className="footer">
        <span>{t('footer')}</span>
        <span className="footer-links">
          <button className="linklike" onClick={() => goTab('calculator')}>{t('calculator')}</button>
          <button className="linklike" onClick={() => goTab('guides')}>{t('guides')}</button>
        </span>
      </footer>
      <BottomNav />
      <Chatbot />
      <ConfirmModal />
      {toast && <div className="toast" role="status">{toast}</div>}
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <Shell />
    </AppProvider>
  );
}
