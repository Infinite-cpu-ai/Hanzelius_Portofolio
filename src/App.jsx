import { useEffect } from 'react';
import { HashRouter as Router, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import PointerFX from './components/PointerFX';
import { CloudWipe, Islands, Sky } from './components/Sky';
import Home from './pages/Home';
import About from './pages/About';
import Projects from './pages/Projects';
import Achievements from './pages/Achievements';
import Contact from './pages/Contact';

const Pages = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <CloudWipe key={pathname} />
      <main style={{ position: 'relative' }}>
        <Sky />
        <Islands />
        <div key={pathname} style={{ position: 'relative' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/achievements" element={<Achievements />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </main>
    </>
  );
};

function App() {
  return (
    <Router>
      <MotionConfig reducedMotion="user">
        <Navbar />
        <Pages />
        <Footer />
        <PointerFX />
      </MotionConfig>
    </Router>
  );
}

export default App;
