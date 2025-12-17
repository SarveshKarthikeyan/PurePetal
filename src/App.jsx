
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar';
import HeroCarousel from './components/sections/HeroCarousel';
import TrustBar from './components/sections/TrustBar';
import ShopByConcern from './components/sections/ShopByConcern';
import ProductGrid from './components/sections/ProductGrid';
import RoutineSteps from './components/sections/RoutineSteps';
import IngredientsStory from './components/sections/IngredientsStory';
import Testimonials from './components/sections/Testimonials';
import Newsletter from './components/sections/Newsletter';
import Footer from './components/layout/Footer';
import About from './components/pages/About';
import { ShopProvider } from './context/ShopContext';
import { ToastProvider } from './context/ToastContext';

function App() {
  return (
    <ShopProvider>
      <ToastProvider>
        <Router>
          <div className="min-h-screen bg-neem-bg text-neem-text font-sans antialiased selection:bg-neem-primary selection:text-white">
            <Navbar />
            <Routes>
              <Route path="/" element={
                <main>
                  <HeroCarousel />
                  <TrustBar />
                  <ShopByConcern />
                  <ProductGrid />
                  <RoutineSteps />
                  <IngredientsStory />
                  <Testimonials />
                  <Newsletter />
                </main>
              } />
              <Route path="/about" element={<About />} />
            </Routes>
            <Footer />
          </div>
        </Router>
      </ToastProvider>
    </ShopProvider>
  );
}

export default App;
