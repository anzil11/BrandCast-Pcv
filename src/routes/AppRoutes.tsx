import { AnimatePresence } from 'framer-motion';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout';
import { Home } from '../pages/Home';
import { About } from '../pages/About';
import { PodcastStudio } from '../pages/PodcastStudio';
import { Services } from '../pages/Services';
import { Portfolio } from '../pages/Portfolio';
import { ProjectDetail } from '../pages/ProjectDetail';
import { Gallery } from '../pages/Gallery';
import { Booking } from '../pages/Booking';
import { Contact } from '../pages/Contact';

export function AppRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<MainLayout><Home /></MainLayout>} />
        <Route path="/about" element={<MainLayout><About /></MainLayout>} />
        <Route path="/studio" element={<MainLayout><PodcastStudio /></MainLayout>} />
        <Route path="/podcast-studio" element={<MainLayout><PodcastStudio /></MainLayout>} />
        <Route path="/services" element={<MainLayout><Services /></MainLayout>} />
        <Route path="/portfolio" element={<MainLayout><Portfolio /></MainLayout>} />
        <Route path="/portfolio/:slug" element={<MainLayout><ProjectDetail /></MainLayout>} />
        <Route path="/gallery" element={<MainLayout><Gallery /></MainLayout>} />
        <Route path="/book" element={<MainLayout><Booking /></MainLayout>} />
        <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </AnimatePresence>
  );
}
