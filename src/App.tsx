import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { ScrollManager } from './components/ScrollManager';
import { SeoManager } from './components/SeoManager';
import { CartProvider, useCartState } from './lib/cart';
import { About } from './pages/About';
import { Checkout } from './pages/Checkout';
import { Home } from './pages/Home';
import { Legal } from './pages/Legal';
import { NotFound } from './pages/NotFound';
import { Process } from './pages/Process';
import { ProductDetail } from './pages/ProductDetail';
import { ReadyMade } from './pages/ReadyMade';
import { ReadyMadeDetail } from './pages/ReadyMadeDetail';
import { Start } from './pages/Start';
import { Store } from './pages/Store';

export function AppShell({ hydrateCart = true }: { hydrateCart?: boolean }) {
  const cart = useCartState(hydrateCart);

  return (
    <CartProvider value={cart}>
      <SeoManager />
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <ScrollManager />
      <Header />
      <main id="main" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/store" element={<Store />} />
          <Route path="/store/:id" element={<ProductDetail />} />
          <Route path="/ready-made" element={<ReadyMade />} />
          <Route path="/ready-made/:id" element={<ReadyMadeDetail />} />
          <Route path="/process" element={<Process />} />
          <Route path="/about" element={<About />} />
          <Route path="/start" element={<Start />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/privacy" element={<Legal kind="privacy" />} />
          <Route path="/terms" element={<Legal kind="terms" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}

export function App({ hydrateCart = true }: { hydrateCart?: boolean }) {
  return (
    <BrowserRouter>
      <AppShell hydrateCart={hydrateCart} />
    </BrowserRouter>
  );
}
