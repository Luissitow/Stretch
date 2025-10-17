import { useState } from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, Shield } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

interface FooterProps {
  onNavigate: (page: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log('Contact form submitted:', formData);
    // Reset form
    setFormData({ name: '', email: '', message: '' });
    alert('¡Gracias por tu mensaje! Te responderemos pronto.');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <footer className="glass-card text-stretch-card-text border-t border-stretch-border transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4 text-stretch-yellow">
              Stretch
            </h3>
            <p className="text-stretch-muted-text mb-4">
              Empresa líder en procesamiento y enlatado de alimentos comprometida con la calidad, sustentabilidad e innovación.
            </p>
            <div className="flex space-x-2 mb-4">
              <Shield className="h-5 w-5 text-stretch-yellow" />
              <span className="text-sm text-stretch-muted-text">Sitio SSL Seguro</span>
            </div>
            <div className="flex space-x-4">
              <Facebook className="h-6 w-6 text-stretch-muted-text hover:text-stretch-blue cursor-pointer transition-colors" />
              <Twitter className="h-6 w-6 text-stretch-muted-text hover:text-stretch-blue cursor-pointer transition-colors" />
              <Linkedin className="h-6 w-6 text-stretch-muted-text hover:text-stretch-blue cursor-pointer transition-colors" />
              <Instagram className="h-6 w-6 text-stretch-muted-text hover:text-stretch-orange cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Enlaces Rápidos</h3>
            <ul className="space-y-2">
              {[
                { name: 'Inicio', id: 'home' },
                { name: 'Productos', id: 'products' },
                { name: 'Nosotros', id: 'about' },
                { name: 'Sustentabilidad', id: 'sustainability' },
                { name: 'Contacto', id: 'contact' }
              ].map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => onNavigate(item.id)}
                    className="text-stretch-muted-text hover:text-stretch-orange transition-colors"
                  >
                    {item.name}
                  </button>
                </li>
              ))}
              <li>
                <a href="#" className="text-stretch-muted-text hover:text-stretch-orange transition-colors">
                  Política de Privacidad
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Información de Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-stretch-orange" />
                <span className="text-stretch-muted-text">+52 (55) 1234-5678</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-stretch-orange" />
                <span className="text-stretch-muted-text">info@stretch.com</span>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 mt-1 text-stretch-orange" />
                <span className="text-stretch-muted-text">Av. Industrial 123<br />Valle Alimentario, CDMX 01234</span>
              </div>
            </div>
            <div className="mt-4">
              <a
                href="#"
                className="text-sm text-stretch-muted-text hover:text-stretch-blue transition-colors underline"
              >
                Ver Perfil de Google Business
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Ponte en Contacto</h3>
            <form onSubmit={handleSubmit} className="space-y-3">
              <Input
                type="text"
                name="name"
                placeholder="Tu Nombre"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text"
              />
              <Input
                type="email"
                name="email"
                placeholder="Tu Email"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text"
              />
              <Textarea
                name="message"
                placeholder="Tu Mensaje"
                rows={3}
                value={formData.message}
                onChange={handleInputChange}
                required
                className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text"
              />
              <Button
                type="submit"
                className="w-full bg-stretch-blue hover:bg-stretch-blue-dark text-white transition-colors"
              >
                Enviar Mensaje
              </Button>
            </form>
          </div>
        </div>

        <div className="border-t border-stretch-border mt-8 pt-8 text-center text-stretch-muted-text">
          <p>&copy; 2024 Stretch Procesamiento de Alimentos. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
}