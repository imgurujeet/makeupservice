import { BrowserRouter, Route, Routes, useLocation } from 'react-router';
import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import MobileActionBar from './components/MobileActionBar/MobileActionBar';
import PageManager from './components/PageManager/PageManager';
import PlanDrawer from './components/PlanDrawer/PlanDrawer';
import WhatsAppButton from './components/WhatsAppButton/WhatsAppButton';
import HomePage from './pages/HomePage';
import MakeupPage from './pages/MakeupPage';
import EventsPage from './pages/EventsPage';
import ContactPage from './pages/ContactPage';
import NotFoundPage from './pages/NotFoundPage';
import PlanProvider from './plan/PlanProvider';

function Site() {
  // Hosts may serve /events/index.html as "/events/"
  const page = useLocation().pathname.replace(/(.)\/$/, '$1');

  return (
    <>
      <div id="site">
        <a href="#main-content" className="sr-only">
          Skip to main content
        </a>
        <Navbar solid={!['/', '/bridal-makeup', '/events'].includes(page)} />
        <main id="main-content" key={page} className="page-enter">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/bridal-makeup" element={<MakeupPage />} />
            <Route path="/events" element={<EventsPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppButton />
        <MobileActionBar key={`bar-${page}`} />
      </div>
      <PlanDrawer />
      <PageManager page={page} />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <PlanProvider>
        <Site />
      </PlanProvider>
    </BrowserRouter>
  );
}
