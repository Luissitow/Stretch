import { useState } from 'react';
import { Search, Filter, Download } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Product {
  id: string;
  name: string;
  description: string;
  category: string;
  price: string;
  image: string;
  benefits: string[];
}

interface ProductsProps {
  onNavigate: (page: string, productId?: string) => void;
}

export function Products({ onNavigate }: ProductsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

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
    },
    {
      id: '7',
      name: 'Elote Cremoso en Lata',
      description: 'Elote en crema con textura suave y sabor casero tradicional.',
      category: 'vegetables',
      price: '$2.89/lata',
      image: 'https://images.unsplash.com/photo-1573831342830-0a8a99e000df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JuJTIwY3JlYW18ZW58MXx8fHwxNzM0MzkyMTQ2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      benefits: ['Cremoso Natural', 'Sin Aditivos', 'Listo para Servir']
    },
    {
      id: '8',
      name: 'Zanahorias en Rodajas',
      description: 'Zanahorias frescas cortadas en rodajas perfectas y envasadas en agua.',
      category: 'vegetables',
      price: '$2.39/lata',
      image: 'https://images.unsplash.com/photo-1445282768818-728615cc910a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      benefits: ['Rico en Vitamina A', 'Corte Uniforme', 'Textura Perfecta']
    },
    {
      id: '9',
      name: 'Salsa Picante Artesanal',
      description: 'Salsa picante con chiles jalapeños y especias mexicanas tradicionales.',
      category: 'sauces',
      price: '$4.99/frasco',
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      benefits: ['Chiles Mexicanos', 'Receta Tradicional', 'Nivel Medio de Picor']
    },
    {
      id: '10',
      name: 'Betabel en Cubos',
      description: 'Betabel fresco cortado en cubos perfectos, conservado naturalmente.',
      category: 'vegetables',
      price: '$2.69/lata',
      image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      benefits: ['Antioxidantes Naturales', 'Sin Colorantes', 'Sabor Intenso']
    },
    {
      id: '11',
      name: 'Frutas Mixtas en Almíbar',
      description: 'Selección premium de frutas tropicales en almíbar ligero.',
      category: 'fruits',
      price: '$3.79/lata',
      image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      benefits: ['Frutas Tropicales', 'Almíbar Ligero', 'Rico en Vitaminas']
    },
    {
      id: '12',
      name: 'Duraznos en Mitades',
      description: 'Duraznos amarillos dulces, en mitades perfectas en su jugo natural.',
      category: 'fruits',
      price: '$3.19/lata',
      image: 'https://images.unsplash.com/photo-1562887284-5b41e5b32c7e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80',
      benefits: ['En Jugo Natural', 'Sin Azúcar Añadida', 'Textura Firme']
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

  return (
    <div className="pt-16 bg-stretch-bg transition-colors duration-300">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-br from-stretch-muted-bg to-stretch-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              Catálogo de Productos
            </h1>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto leading-relaxed">
              Explora nuestra gama completa de alimentos enlatados y procesados premium. 
              Desde nuestro elote estrella hasta salsas artesanales y frutas selectas.
            </p>
          </motion.div>

          {/* Search and Filter Section */}
          <motion.div 
            className="flex flex-col lg:flex-row gap-6 items-center justify-between mb-12 p-6 glass-card rounded-2xl shadow-lg hover:glass-strong transition-all duration-300"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-stretch-muted-text" />
              <Input
                type="text"
                placeholder="Buscar productos..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text focus:border-stretch-blue transition-colors duration-300"
              />
            </div>

            {/* Category Filters */}
            <div className="flex items-center gap-3">
              <Filter className="h-5 w-5 text-stretch-muted-text" />
              <div className="flex gap-2 flex-wrap">
                {categories.map((category) => (
                  <Button
                    key={category.id}
                    variant={selectedCategory === category.id ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(category.id)}
                    className={`transition-all duration-300 ${
                      selectedCategory === category.id 
                        ? 'bg-stretch-blue hover:bg-stretch-blue-dark text-white border-stretch-blue shadow-lg' 
                        : 'border-stretch-border text-stretch-text hover:bg-stretch-blue hover:text-white hover:border-stretch-blue'
                    }`}
                  >
                    {category.name}
                  </Button>
                ))}
              </div>
            </div>

            {/* Results Count */}
            <div className="text-sm text-stretch-muted-text whitespace-nowrap">
              {filteredProducts.length} producto{filteredProducts.length !== 1 ? 's' : ''} encontrado{filteredProducts.length !== 1 ? 's' : ''}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid Section */}
      <section className="py-12 bg-stretch-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredProducts.length > 0 ? (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
            >
              {filteredProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 40, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ 
                    duration: 0.6, 
                    delay: index * 0.1,
                    ease: "easeOut"
                  }}
                >
                  <Card className="glass-card hover:glass-strong hover:shadow-xl transition-all duration-500 overflow-hidden group hover:-translate-y-2 hover:border-stretch-blue h-full flex flex-col">
                    <CardHeader className="p-0 relative overflow-hidden">
                      <ImageWithFallback
                        src={product.image}
                        alt={product.name}
                        className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <div className="absolute top-4 right-4">
                        <Button
                          variant="secondary"
                          size="icon"
                          className="bg-white/90 hover:bg-white shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0"
                          title="Descargar Ficha Técnica"
                        >
                          <Download className="h-4 w-4 text-stretch-blue" />
                        </Button>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="p-6 flex-1 flex flex-col">
                      <div className="flex justify-between items-start mb-3">
                        <h3 className="text-lg font-semibold bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent line-clamp-2 flex-1 mr-2">
                          {product.name}
                        </h3>
                        <span className="text-lg font-bold bg-gradient-to-r from-stretch-orange to-stretch-orange-dark bg-clip-text text-transparent whitespace-nowrap">
                          {product.price}
                        </span>
                      </div>
                      
                      <p className="text-stretch-muted-text mb-4 line-clamp-3 flex-1">
                        {product.description}
                      </p>
                      
                      <div className="flex flex-wrap gap-2 mb-4">
                        {product.benefits.map((benefit, benefitIndex) => (
                          <motion.div
                            key={benefitIndex}
                            initial={{ opacity: 0, scale: 0 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: index * 0.1 + benefitIndex * 0.05 }}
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
                      <Button
                        onClick={() => onNavigate('product', product.id)}
                        className="w-full bg-stretch-blue hover:bg-stretch-blue-dark text-white hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
                      >
                        Ver Detalles
                      </Button>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              className="text-center py-20"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="glass-card hover:glass-strong rounded-2xl p-12 max-w-md mx-auto transition-all duration-300">
                <div className="w-20 h-20 bg-stretch-muted-bg rounded-full flex items-center justify-center mx-auto mb-6">
                  <Search className="h-10 w-10 text-stretch-muted-text" />
                </div>
                <h3 className="text-xl font-semibold text-stretch-text mb-4">
                  No se encontraron productos
                </h3>
                <p className="text-stretch-muted-text mb-6">
                  No hay productos que coincidan con tu búsqueda. Intenta con otros términos o filtros.
                </p>
                <Button
                  onClick={() => {
                    setSearchTerm('');
                    setSelectedCategory('all');
                  }}
                  variant="outline"
                  className="border-stretch-blue text-stretch-blue hover:bg-stretch-blue hover:text-white transition-colors duration-300"
                >
                  Limpiar Filtros
                </Button>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Featured Categories Section */}
      <section className="py-20 bg-gradient-to-b from-stretch-bg to-stretch-muted-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              Categorías Destacadas
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Explora nuestras categorías principales y descubre la calidad Stretch en cada producto.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {categories.slice(1).map((category, index) => {
              const categoryProducts = products.filter(p => p.category === category.id);
              const gradients = [
                'from-stretch-blue to-stretch-blue-dark',
                'from-stretch-orange to-stretch-orange-dark',
                'from-stretch-yellow to-stretch-yellow-dark'
              ];
              
              return (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.8 }}
                  viewport={{ once: true }}
                >
                  <Card 
                    className="glass-card hover:glass-strong hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 cursor-pointer overflow-hidden"
                    onClick={() => setSelectedCategory(category.id)}
                  >
                    <CardContent className="p-8 text-center">
                      <div className={`w-20 h-20 rounded-full mx-auto mb-6 bg-gradient-to-br ${gradients[index]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                        <span className="text-3xl font-bold text-white">
                          {categoryProducts.length}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold text-stretch-text mb-3 group-hover:text-stretch-blue transition-colors duration-300">
                        {category.name}
                      </h3>
                      <p className="text-stretch-muted-text mb-4">
                        {categoryProducts.length} producto{categoryProducts.length !== 1 ? 's' : ''} disponible{categoryProducts.length !== 1 ? 's' : ''}
                      </p>
                      <Button 
                        variant="outline"
                        size="sm"
                        className="border-stretch-border text-stretch-text hover:bg-stretch-blue hover:text-white hover:border-stretch-blue transition-colors duration-300 group-hover:scale-105"
                      >
                        Ver Productos
                      </Button>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-stretch-muted-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-stretch-text mb-6">
              ¿No encuentras lo que buscas?
            </h2>
            <p className="text-xl text-stretch-muted-text mb-8">
              Nuestro equipo está listo para ayudarte a encontrar la solución perfecta para tus necesidades.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                onClick={() => onNavigate('contact')}
                size="lg"
                className="bg-stretch-blue hover:bg-stretch-blue-dark text-white transition-colors duration-300"
              >
                Contactar Ventas
              </Button>
              <Button
                onClick={() => onNavigate('about')}
                variant="outline"
                size="lg"
                className="border-stretch-orange text-stretch-orange hover:bg-stretch-orange hover:text-white transition-colors duration-300"
              >
                Conoce Más Sobre Nosotros
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}