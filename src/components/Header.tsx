import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { ThemeToggle } from './ThemeToggle';

interface HeaderProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

export function Header({ currentPage, onNavigate }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigationItems = [
    { name: 'Inicio', id: 'home' },
    { name: 'Productos', id: 'products' },
    { name: 'Nosotros', id: 'about' },
    { name: 'Sustentabilidad', id: 'sustainability' },
    { name: 'Oportunidades', id: 'careers' },
    { name: 'Contacto', id: 'contact' },
  ];

  return (
    <motion.header 
      className="fixed top-0 w-full glass-nav z-50 border-b-2 border-gradient-to-r from-stretch-blue to-stretch-orange transition-all duration-300"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div 
            className="flex-shrink-0"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <button
              onClick={() => onNavigate('home')}
              className="text-3xl font-bold bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent hover:from-stretch-orange hover:to-stretch-orange-dark transition-all duration-300"
            >
              Stretch
            </button>
          </motion.div>

          {/* Desktop Navigation */}
          <nav className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navigationItems.map((item, index) => (
                <motion.button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-4 py-2 rounded-full transition-all duration-300 font-medium ${
                    currentPage === item.id
                      ? 'text-white shadow-lg bg-stretch-blue'
                      : 'text-stretch-text hover:text-white hover:shadow-md hover:bg-stretch-orange'
                  }`}
                  onMouseEnter={(e) => {
                    if (currentPage !== item.id) {
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (currentPage !== item.id) {
                      e.currentTarget.style.transform = 'translateY(0)';
                    }
                  }}
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.name}
                </motion.button>
              ))}
            </div>
          </nav>

          {/* Theme toggle and Mobile menu button */}
          <div className="flex items-center space-x-2">
            {/* Theme Toggle Button */}
            <ThemeToggle />

            {/* Mobile menu button */}
            <div className="md:hidden">
              <motion.div
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="text-stretch-text hover:text-stretch-orange"
                >
                  {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                </Button>
              </motion.div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <motion.div 
          className="md:hidden"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 glass-strong shadow-2xl transition-all duration-300">
            {navigationItems.map((item, index) => (
              <motion.button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMenuOpen(false);
                }}
                className={`block w-full text-left px-4 py-3 rounded-lg text-base transition-all duration-300 font-medium ${
                  currentPage === item.id
                    ? 'text-white shadow-lg bg-stretch-blue'
                    : 'text-stretch-text hover:text-white hover:bg-stretch-orange'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1, duration: 0.3 }}
                whileHover={{ x: 10 }}
              >
                {item.name}
              </motion.button>
            ))}
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}