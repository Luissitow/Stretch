import { useState } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Products } from './components/Products';
import { ProductDetail } from './components/ProductDetail';
import { About } from './components/About';
import { Sustainability } from './components/Sustainability';
import { Careers } from './components/Careers';
import { Contact } from './components/Contact';
import { ThemeProvider } from './hooks/use-theme';
import backgroundImage from 'figma:asset/66f586a0a07ea7008a67a84ac528d8493feea7ce.png';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);

  const handleNavigate = (page: string, productId?: string) => {
    setCurrentPage(page);
    if (productId) {
      setSelectedProductId(productId);
    }
    // Scroll to top when navigating
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home onNavigate={handleNavigate} />;
      case 'products':
        return <Products onNavigate={handleNavigate} />;
      case 'product':
        return selectedProductId ? (
          <ProductDetail productId={selectedProductId} onNavigate={handleNavigate} />
        ) : (
          <Products onNavigate={handleNavigate} />
        );
      case 'about':
        return <About onNavigate={handleNavigate} />;
      case 'sustainability':
        return <Sustainability onNavigate={handleNavigate} />;
      case 'careers':
        return <Careers onNavigate={handleNavigate} />;
      case 'contact':
        return <Contact onNavigate={handleNavigate} />;
      default:
        return <Home onNavigate={handleNavigate} />;
    }
  };

  return (
    <ThemeProvider>
      <div 
        className="min-h-screen bg-stretch-bg transition-colors duration-300 relative"
        style={{
          backgroundImage: `url(${backgroundImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Semi-transparent overlay for better readability */}
        <div className="absolute inset-0 bg-stretch-bg/90 dark:bg-stretch-bg/95 transition-colors duration-300"></div>
        
        <div className="relative z-10">
          <Header currentPage={currentPage} onNavigate={handleNavigate} />
          <main className="min-h-screen">
            {renderCurrentPage()}
          </main>
          <Footer onNavigate={handleNavigate} />
        </div>
      </div>
    </ThemeProvider>
  );
}