import { useState } from 'react';
import { ArrowRight, Award, Leaf, Users, Search, Filter, Download, Target, Mail, Phone, MapPin, Clock, Send, Building2 } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import cornProductImage from 'figma:asset/fba7db5bf47a93af0952c72c9c870a1a6f341d2a.png';
import cornHeroImage from '../assets/fba7db5bf47a93af0952c72c9c870a1a6f341d2a.png';
import homeBackgroundImage from 'figma:asset/dadb4467f9bfd0cded2cac118ed3aab0562c11c9.png';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: string;
  image: string;
  benefits: string[];
}

interface HomeProps {
  onNavigate: (page: string, productId?: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    message: ''
  });

  const products: Product[] = [
    {
      id: '1',
      name: 'Elote Premium en Grano',
      description: 'Granos de elote dulces y tiernos, envasados en su punto de frescura sin conservadores añadidos.',
      category: 'vegetables',
      price: '$2.49/lata',
      image: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      benefits: ['Sin GMO', 'Empaque Sin BPA', 'Del Campo']
    },
    {
      id: '2',
      name: 'Verduras Mixtas',
      description: 'Mezcla nutritiva de zanahorias, chícharos, ejotes y elote en jugos naturales.',
      category: 'vegetables',
      price: '$3.29/lata',
      image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      benefits: ['Rico en Vitaminas', 'Bajo en Sodio', 'Listo para Comer']
    },
    {
      id: '3',
      name: 'Salsa de Tomate Orgánica',
      description: 'Salsa de tomate rica y sabrosa hecha con tomates orgánicos madurados en la vid.',
      category: 'sauces',
      price: '$1.99/lata',
      image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0b21hdG8lMjBzYXVjZXxlbnwxfHx8fDE3MzQzOTIxNDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      benefits: ['USDA Orgánico', 'Sin Azúcar Añadida', 'Sin Gluten']
    },
    {
      id: '4',
      name: 'Ejotes Cortados',
      description: 'Ejotes tiernos cortados a la perfección y envasados en sus jugos naturales.',
      category: 'vegetables',
      price: '$2.79/lata',
      image: 'https://images.unsplash.com/photo-1605833556294-ea5bfe6cd5db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGJlYW5zfGVufDF8fHx8MTczNDM5MjE0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      benefits: ['Alto en Fibra', 'Saludable para el Corazón', 'Tamaño Familiar']
    },
    {
      id: '5',
      name: 'Chícharos Dulces',
      description: 'Chícharos frescos del huerto cosechados en su punto de ternura y sabor dulce natural.',
      category: 'vegetables',
      price: '$2.29/lata',
      image: 'https://images.unsplash.com/photo-1587735243615-c03f25aaff15?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      benefits: ['Rico en Proteína', 'Bajo en Grasa', 'Para Niños']
    },
    {
      id: '6',
      name: 'Salsa para Pasta Premium',
      description: 'Salsa para pasta estilo italiano tradicional con hierbas y especias.',
      category: 'sauces',
      price: '$3.49/frasco',
      image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      benefits: ['Receta Auténtica', 'Con Albahaca', 'Frasco de Vidrio']
    }
  ];

  const categories = [
    { id: 'all', name: 'Todos los Productos' },
    { id: 'vegetables', name: 'Verduras' },
    { id: 'sauces', name: 'Salsas' },
    { id: 'fruits', name: 'Frutas' }
  ];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const features = [
    {
      icon: Award,
      title: 'Calidad Premium',
      description: 'Procesamiento de vanguardia que garantiza los más altos estándares de calidad en todos nuestros productos.',
      color: '#004AAD',
      gradient: 'from-stretch-blue to-stretch-blue-dark'
    },
    {
      icon: Leaf,
      title: 'Prácticas Sustentables',
      description: 'Comprometidos con soluciones de procesamiento y empaque ambientalmente responsables.',
      color: '#FFC72C',
      gradient: 'from-stretch-yellow to-stretch-yellow-dark'
    },
    {
      icon: Users,
      title: 'Socio Confiable',
      description: 'Más de 50 años de experiencia sirviendo a minoristas y distribuidores a nivel nacional.',
      color: '#FF6F20',
      gradient: 'from-stretch-orange to-stretch-orange-dark'
    }
  ];

  const stats = [
    { number: '50+', label: 'Años de Experiencia' },
    { number: '500M+', label: 'Latas Producidas Anualmente' },
    { number: '200+', label: 'Empleados' },
    { number: '48', label: 'Estados Atendidos' }
  ];

  const contactInfo = [
    {
      icon: Phone,
      title: 'Teléfono',
      detail: '+52 (55) 1234-5678',
      color: '#004AAD'
    },
    {
      icon: Mail,
      title: 'Email',
      detail: 'info@stretch.com',
      color: '#FF6F20'
    },
    {
      icon: MapPin,
      title: 'Dirección',
      detail: 'Av. Industrial 123, Valle Alimentario, CDMX',
      color: '#FFC72C'
    },
    {
      icon: Clock,
      title: 'Horarios',
      detail: 'Lun-Vie: 8AM - 6PM CST',
      color: '#004AAD'
    }
  ];

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Formulario de contacto rápido enviado:', contactForm);
    alert('¡Gracias por tu mensaje! Te responderemos pronto.');
    setContactForm({ name: '', email: '', message: '' });
  };

  const handleContactInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setContactForm({
      ...contactForm,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div 
      className="pt-16 bg-stretch-bg transition-colors duration-300 relative"
      style={{
        backgroundImage: `url(${homeBackgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
        backgroundRepeat: 'no-repeat'
      }}
    >
      {/* Semi-transparent overlay for better readability */}
      <div className="absolute inset-0 bg-stretch-bg/92 dark:bg-stretch-bg/96 transition-colors duration-300"></div>
      
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="relative min-h-[600px] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-stretch-blue/5 to-stretch-orange/5"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <motion.h1 
                className="text-5xl lg:text-6xl font-bold leading-tight mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                <span className="bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">Procesamiento</span>{' '}
                <span className="bg-gradient-to-r from-stretch-orange to-stretch-orange-dark bg-clip-text text-transparent">de Alimentos</span>{' '}
                <span className="bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">de Calidad</span>
              </motion.h1>
              <motion.p 
                className="text-xl text-stretch-muted-text mb-8 leading-relaxed"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Del campo a tu mesa, Stretch entrega alimentos enlatados y procesados premium 
                con calidad, sustentabilidad e innovación sin compromisos en cada paso.
              </motion.p>
              <motion.div 
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
              >
                <Button
                  onClick={() => {
                    const productsSection = document.getElementById('products-section');
                    if (productsSection) {
                      productsSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  size="lg"
                  className="bg-stretch-blue hover:bg-stretch-blue-dark text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                >
                  Explorar Productos
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
                <Button
                  onClick={() => {
                    const aboutSection = document.getElementById('about-section');
                    if (aboutSection) {
                      aboutSection.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  variant="outline"
                  size="lg"
                  className="border-2 border-stretch-orange text-stretch-orange hover:bg-stretch-orange hover:text-white transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl"
                >
                  Conoce Más
                </Button>
              </motion.div>
            </motion.div>
            <motion.div 
              className="relative"
              initial={{ opacity: 0, x: 50, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            >
              <img
                src={cornHeroImage}
                alt="Elote fresco - Producto estrella de Stretch"
                className="w-full h-96 object-cover rounded-3xl shadow-2xl transform hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-stretch-yellow/20 to-transparent"></div>
              <div className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-stretch-yellow to-stretch-orange rounded-full opacity-80 animate-pulse"></div>
              <div className="absolute -bottom-6 -left-6 w-16 h-16 bg-gradient-to-br from-stretch-blue to-stretch-blue-dark rounded-full opacity-70 animate-pulse delay-1000"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products-section" className="py-20 bg-gradient-to-b from-stretch-bg to-stretch-muted-bg transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              Nuestros Productos Premium
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-2xl mx-auto">
              Descubre nuestra gama completa de alimentos enlatados y procesados premium, 
              elaborados con cuidado y llenos de nutrición.
            </p>
          </motion.div>

          {/* Filters and Search */}
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-12">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-stretch-muted-text" />
              <Input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 bg-stretch-card-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text transition-colors duration-300"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-stretch-muted-text" />
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`transition-colors duration-300 ${
                      selectedCategory === category.id 
                        ? 'bg-stretch-blue hover:bg-stretch-blue-dark text-white border-stretch-blue' 
                        : 'border-stretch-blue text-stretch-blue hover:bg-stretch-blue hover:text-white'
                    }`}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 40, scale: 0.95 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  ease: "easeOut"
                }}
                viewport={{ once: true }}
              >
                <Card className="glass-card hover:glass-strong hover:shadow-xl transition-all duration-500 overflow-hidden group hover:-translate-y-2 hover:border-stretch-blue">
                  <CardHeader className="p-0 relative overflow-hidden">
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </CardHeader>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="text-xl font-semibold bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
                        {product.name}
                      </h3>
                      <span className="text-lg font-bold bg-gradient-to-r from-stretch-orange to-stretch-orange-dark bg-clip-text text-transparent">
                        {product.price}
                      </span>
                    </div>
                    <p className="text-stretch-muted-text mb-4 line-clamp-2">
                      {product.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {product.benefits.map((benefit, benefitIndex) => (
                        <motion.div
                          key={benefitIndex}
                          initial={{ opacity: 0, scale: 0 }}
                          whileInView={{ opacity: 1, scale: 1 }}
                          transition={{ delay: index * 0.1 + benefitIndex * 0.05 }}
                          viewport={{ once: true }}
                        >
                          <Badge
                            variant="secondary"
                            className="text-xs bg-stretch-yellow/20 text-stretch-blue border border-stretch-yellow/30 hover:bg-stretch-yellow/30 transition-colors duration-300"
                          >
                            {benefit}
                          </Badge>
                        </motion.div>
                      ))}
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0">
                    <div className="flex gap-2 w-full">
                      <Button
                        onClick={() => onNavigate('product', product.id)}
                        className="flex-1 bg-stretch-blue hover:bg-stretch-blue-dark text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        Ver Detalles
                      </Button>
                      <Button
                        variant="outline"
                        size="icon"
                        className="border-2 border-stretch-orange text-stretch-orange hover:bg-stretch-orange hover:text-white transition-all duration-300 hover:scale-110 shadow-lg"
                        title="Descargar Ficha Técnica"
                      >
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-xl text-stretch-muted-text">
                No se encontraron productos que coincidan con tus criterios.
              </p>
              <Button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="mt-4"
                variant="outline"
                className="border-stretch-blue text-stretch-blue hover:bg-stretch-blue hover:text-white transition-colors duration-300"
              >
                Limpiar Filtros
              </Button>
            </div>
          )}

          {/* View All Products Button */}
          <div className="text-center">
            <Button
              onClick={() => onNavigate('products')}
              size="lg"
              variant="outline"
              className="border-2 border-stretch-orange text-stretch-orange hover:bg-stretch-orange hover:text-white transition-colors duration-300"
            >
              Ver Todos los Productos
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gradient-to-b from-stretch-muted-bg to-stretch-bg relative overflow-hidden transition-colors duration-300">
        <div className="absolute inset-0 bg-gradient-to-r from-stretch-blue/10 to-stretch-orange/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              ¿Por Qué Elegir Stretch?
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Combinamos décadas de experiencia con tecnología de vanguardia para entregar 
              soluciones excepcionales de procesamiento de alimentos que cumplen con los más altos estándares de la industria.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ 
                  opacity: 0, 
                  x: index === 0 ? -50 : index === 2 ? 50 : 0,
                  y: index === 1 ? 50 : 0
                }}
                whileInView={{ opacity: 1, x: 0, y: 0 }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  ease: "easeOut"
                }}
                viewport={{ once: true }}
              >
                <Card className="glass-card hover:glass-strong hover:shadow-2xl transition-all duration-500 group hover:-translate-y-4 relative overflow-hidden">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                  <CardContent className="p-8 text-center relative">
                    <motion.div 
                      className={`w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center bg-gradient-to-br ${feature.gradient} shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <feature.icon className="h-10 w-10 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-4 text-stretch-text group-hover:text-stretch-blue transition-all duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-stretch-muted-text leading-relaxed group-hover:text-stretch-text transition-colors duration-300">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about-section" className="py-20 bg-stretch-muted-bg transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-6 text-stretch-blue">
              Acerca de Stretch
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-2xl mx-auto">
              Durante más de cinco décadas, hemos estado entregando soluciones premium de procesamiento de alimentos 
              con calidad y sustentabilidad sin compromisos.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
            {/* Mission & Vision */}
            <div>
              <div className="flex items-center mb-6">
                <Target className="h-8 w-8 mr-3 text-stretch-blue" />
                <h3 className="text-2xl font-bold text-stretch-text">Nuestra Misión</h3>
              </div>
              <p className="text-lg text-stretch-muted-text leading-relaxed mb-8">
                Proporcionar a las familias alimentos enlatados y procesados de la más alta calidad manteniendo 
                prácticas sustentables que protejan nuestro medio ambiente para las futuras generaciones.
              </p>
              
              <div className="flex items-center mb-6">
                <Users className="h-8 w-8 mr-3 text-stretch-orange" />
                <h3 className="text-2xl font-bold text-stretch-text">Nuestra Visión</h3>
              </div>
              <p className="text-lg text-stretch-muted-text leading-relaxed">
                Ser el nombre más confiable en procesamiento de alimentos, conocido por nuestro compromiso inquebrantable con 
                la calidad, sustentabilidad e innovación.
              </p>
            </div>

            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1562664514-7b70de45a61b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwZmFjdG9yeSUyMHByb2Nlc3NpbmclMjBwbGFudHxlbnwxfHx8fDE3NTcyNzUxMzR8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Planta de procesamiento Stretch"
                className="w-full h-80 object-cover rounded-2xl shadow-xl"
              />
              <div className="absolute inset-0 rounded-2xl bg-stretch-blue/10"></div>
            </div>
          </div>

          {/* Stats */}
          <motion.div 
            className="rounded-3xl p-12 text-white mb-8 relative overflow-hidden shadow-2xl bg-gradient-to-r from-stretch-blue via-stretch-blue-light to-stretch-orange"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-stretch-blue/20 to-stretch-orange/20"></div>
            <div className="relative">
              <motion.div 
                className="text-center mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h3 className="text-3xl font-bold mb-4">Nuestro Impacto</h3>
                <p className="text-xl opacity-90">Entregando excelencia en cada métrica</p>
              </motion.div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {stats.map((stat, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, y: 30, scale: 0.8 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ 
                      delay: 0.4 + index * 0.1, 
                      duration: 0.6,
                      ease: "easeOut"
                    }}
                    viewport={{ once: true }}
                    whileHover={{ scale: 1.1 }}
                    className="group"
                  >
                    <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:text-stretch-yellow transition-colors duration-300">
                      {stat.number}
                    </div>
                    <div className="text-lg opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="text-center">
            <Button
              onClick={() => onNavigate('about')}
              size="lg"
              variant="outline"
              className="border-2 border-stretch-blue text-stretch-blue hover:bg-stretch-blue hover:text-white transition-colors duration-300"
            >
              Conoce Nuestra Historia Completa
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-stretch-bg transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-stretch-blue">
              ¿Listo para Asociarte con Nosotros?
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-2xl mx-auto">
              Conecta con nuestro equipo para discutir tus necesidades de procesamiento de alimentos y 
              descubrir cómo podemos ayudarte a crecer.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactInfo.map((info, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.6 }}
                  viewport={{ once: true }}
                >
                  <Card className="glass-card hover:glass-strong p-6 hover:shadow-lg transition-all duration-300 group hover:border-stretch-blue">
                    <div className="flex items-center space-x-4">
                      <div 
                        className="w-12 h-12 rounded-full flex items-center justify-center text-white"
                        style={{ backgroundColor: info.color }}
                      >
                        <info.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-stretch-text mb-1">
                          {info.title}
                        </h3>
                        <p className="text-stretch-muted-text">
                          {info.detail}
                        </p>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Contact Form */}
            <Card className="glass-card hover:glass-strong p-8 transition-all duration-300">
              <CardHeader className="p-0 mb-6">
                <CardTitle className="text-2xl font-bold text-stretch-text flex items-center">
                  <Send className="h-6 w-6 mr-3 text-stretch-blue" />
                  Envíanos un Mensaje
                </CardTitle>
                <p className="text-stretch-muted-text">
                  Te responderemos dentro de 24 horas hábiles.
                </p>
              </CardHeader>
              <form onSubmit={handleContactSubmit} className="space-y-6">
                <div>
                  <Label htmlFor="name" className="text-stretch-text">Nombre Completo</Label>
                  <Input
                    id="name"
                    name="name"
                    type="text"
                    value={contactForm.name}
                    onChange={handleContactInputChange}
                    required
                    className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                    placeholder="Tu nombre"
                  />
                </div>
                <div>
                  <Label htmlFor="email" className="text-stretch-text">Email</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={contactForm.email}
                    onChange={handleContactInputChange}
                    required
                    className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                    placeholder="tu@email.com"
                  />
                </div>
                <div>
                  <Label htmlFor="message" className="text-stretch-text">Mensaje</Label>
                  <Textarea
                    id="message"
                    name="message"
                    value={contactForm.message}
                    onChange={handleContactInputChange}
                    required
                    rows={4}
                    className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                    placeholder="Cuéntanos sobre tu proyecto o consulta..."
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full bg-stretch-blue hover:bg-stretch-blue-dark text-white transition-colors duration-300"
                  size="lg"
                >
                  <Send className="mr-2 h-5 w-5" />
                  Enviar Mensaje
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}