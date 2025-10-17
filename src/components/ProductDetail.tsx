import { ArrowLeft, Download, Star, Shield, Truck, Award, Leaf, Heart, CheckCircle } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';
const cornProductImage = 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80';

interface ProductDetailProps {
  productId: string;
  onNavigate: (page: string, productId?: string) => void;
}

export function ProductDetail({ productId, onNavigate }: ProductDetailProps) {
  // Mock product data - in real app, this would be fetched based on productId
  const product = {
    id: productId,
    name: 'Elote Premium en Grano',
    description: 'Granos de elote dulces y tiernos, envasados en su punto de frescura sin conservadores añadidos. Nuestro elote premium es obtenido de granjas selectas y procesado usando tecnología de vanguardia para preservar el sabor natural y valor nutricional.',
    category: 'Verduras',
    price: '$2.49/lata',
    image: cornProductImage,
    benefits: ['Sin GMO', 'Empaque Sin BPA', 'Del Campo', 'Sin Conservadores', 'Alto en Fibra'],
    rating: 4.8,
    reviewCount: 127,
    sku: 'ST-ELOTE-001',
    weight: '15.25 oz (432g)',
    ingredients: 'Elote, Agua, Sal de Mar',
    nutritionFacts: {
      servingSize: '1/2 taza (125g)',
      servingsPerContainer: '3.5',
      calories: 60,
      totalFat: '1g',
      sodium: '10mg',
      totalCarbs: '14g',
      dietaryFiber: '2g',
      sugars: '4g',
      protein: '2g'
    },
    features: [
      {
        icon: Shield,
        title: 'Sin BPA',
        description: 'Materiales de empaque seguros para tu familia'
      },
      {
        icon: Award,
        title: 'Calidad Premium',
        description: 'Seleccionado a mano de las mejores granjas'
      },
      {
        icon: Leaf,
        title: 'Natural',
        description: 'Sin conservadores ni aditivos artificiales'
      },
      {
        icon: Heart,
        title: 'Saludable',
        description: 'Rico en fibra y nutrientes esenciales'
      }
    ],
    process: [
      'Selección de elote fresco de granjas certificadas',
      'Lavado y preparación con estándares de higiene',
      'Cocción controlada para preservar nutrientes',
      'Envasado en instalaciones certificadas ISO',
      'Control de calidad en cada lote'
    ],
    usageTips: [
      'Perfecto como acompañamiento para cualquier comida',
      'Ideal para ensaladas y sopas',
      'Excelente para preparar esquites caseros',
      'Se puede consumir frío directamente de la lata'
    ]
  };

  const relatedProducts = [
    {
      id: '2',
      name: 'Verduras Mixtas',
      price: '$3.29/lata',
      image: cornProductImage
    },
    {
      id: '4',
      name: 'Ejotes Cortados',
      price: '$2.79/lata',
      image: cornProductImage
    },
    {
      id: '5',
      name: 'Chícharos Dulces',
      price: '$2.29/lata',
      image: cornProductImage
    }
  ];

  return (
    <div className="pt-16 bg-stretch-bg transition-colors duration-300">
      {/* Back Button */}
      <section className="py-6 bg-stretch-muted-bg border-b border-stretch-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Button
              variant="ghost"
              onClick={() => onNavigate('products')}
              className="text-stretch-text hover:text-stretch-blue hover:bg-stretch-muted-bg transition-colors duration-300"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Volver a Productos
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Product Overview */}
      <section className="py-12 bg-stretch-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl bg-stretch-card-bg border border-stretch-border">
                <ImageWithFallback
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              
              {/* Quality Badges */}
              <div className="absolute top-4 left-4 space-y-2">
                <Badge className="bg-green-500 text-white border-none shadow-lg">
                  <Award className="w-3 h-3 mr-1" />
                  Premium
                </Badge>
                <Badge className="bg-stretch-blue text-white border-none shadow-lg">
                  <Shield className="w-3 h-3 mr-1" />
                  Sin BPA
                </Badge>
              </div>
            </motion.div>

            {/* Product Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6"
            >
              <div>
                <Badge className="bg-stretch-orange/20 text-stretch-orange border-stretch-orange/30 mb-4">
                  {product.category}
                </Badge>
                <h1 className="text-4xl font-bold text-stretch-text mb-4">
                  {product.name}
                </h1>
                <div className="flex items-center space-x-4 mb-6">
                  <div className="flex items-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(product.rating)
                            ? 'text-stretch-yellow fill-current'
                            : 'text-stretch-muted-text'
                        }`}
                      />
                    ))}
                    <span className="ml-2 text-stretch-muted-text">
                      {product.rating} ({product.reviewCount} reseñas)
                    </span>
                  </div>
                </div>
                <div className="text-3xl font-bold text-stretch-orange mb-6">
                  {product.price}
                </div>
              </div>

              <p className="text-lg text-stretch-muted-text leading-relaxed">
                {product.description}
              </p>

              {/* Benefits */}
              <div>
                <h3 className="text-xl font-semibold text-stretch-text mb-4">Beneficios</h3>
                <div className="flex flex-wrap gap-2">
                  {product.benefits.map((benefit, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                    >
                      <Badge
                        variant="secondary"
                        className="bg-stretch-yellow/20 text-stretch-blue border border-stretch-yellow/30 hover:bg-stretch-yellow/30 transition-colors duration-300"
                      >
                        <CheckCircle className="w-3 h-3 mr-1" />
                        {benefit}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Product Details */}
              <div className="bg-stretch-card-bg border border-stretch-border rounded-lg p-6">
                <h3 className="text-lg font-semibold text-stretch-text mb-4">Detalles del Producto</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-stretch-muted-text">SKU:</span>
                    <span className="ml-2 text-stretch-text font-medium">{product.sku}</span>
                  </div>
                  <div>
                    <span className="text-stretch-muted-text">Peso:</span>
                    <span className="ml-2 text-stretch-text font-medium">{product.weight}</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={() => onNavigate('contact')}
                  className="flex-1 bg-stretch-blue hover:bg-stretch-blue-dark text-white transition-colors duration-300"
                  size="lg"
                >
                  Solicitar Cotización
                </Button>
                <Button
                  variant="outline"
                  className="flex-1 border-stretch-orange text-stretch-orange hover:bg-stretch-orange hover:text-white transition-colors duration-300"
                  size="lg"
                >
                  <Download className="mr-2 h-4 w-4" />
                  Ficha Técnica
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-stretch-muted-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              Características Destacadas
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Lo que hace especial a nuestro elote premium y por qué es la elección perfecta para tu familia.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {product.features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 h-full text-center">
                  <CardContent className="p-8">
                    <motion.div 
                      className="w-16 h-16 rounded-full mx-auto mb-6 bg-gradient-to-br from-stretch-blue to-stretch-blue-dark flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <feature.icon className="h-8 w-8 text-white" />
                    </motion.div>
                    <h3 className="text-lg font-semibold mb-3 text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-stretch-muted-text leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Information */}
      <section className="py-20 bg-stretch-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Nutrition Facts */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-stretch-card-bg border-stretch-border h-full">
                <CardHeader>
                  <CardTitle className="text-2xl text-stretch-text">Información Nutricional</CardTitle>
                  <p className="text-stretch-muted-text">Por porción: {product.nutritionFacts.servingSize}</p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center pb-2 border-b border-stretch-border">
                      <span className="font-semibold text-stretch-text">Calorías</span>
                      <span className="text-stretch-text">{product.nutritionFacts.calories}</span>
                    </div>
                    <div className="space-y-3">
                      {[
                        { label: 'Grasa Total', value: product.nutritionFacts.totalFat },
                        { label: 'Sodio', value: product.nutritionFacts.sodium },
                        { label: 'Carbohidratos Totales', value: product.nutritionFacts.totalCarbs },
                        { label: 'Fibra Dietética', value: product.nutritionFacts.dietaryFiber },
                        { label: 'Azúcares', value: product.nutritionFacts.sugars },
                        { label: 'Proteína', value: product.nutritionFacts.protein }
                      ].map((nutrient, index) => (
                        <div key={index} className="flex justify-between items-center text-sm">
                          <span className="text-stretch-muted-text">{nutrient.label}</span>
                          <span className="text-stretch-text">{nutrient.value}</span>
                        </div>
                      ))}
                    </div>
                    <Separator className="bg-stretch-border" />
                    <div className="text-sm text-stretch-muted-text">
                      <p><strong>Porciones por envase:</strong> {product.nutritionFacts.servingsPerContainer}</p>
                      <p className="mt-2"><strong>Ingredientes:</strong> {product.ingredients}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Process & Usage */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Process */}
              <Card className="bg-stretch-card-bg border-stretch-border">
                <CardHeader>
                  <CardTitle className="text-xl text-stretch-text">Proceso de Elaboración</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {product.process.map((step, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <div className="w-6 h-6 rounded-full bg-stretch-blue text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <p className="text-stretch-muted-text">{step}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Usage Tips */}
              <Card className="bg-stretch-card-bg border-stretch-border">
                <CardHeader>
                  <CardTitle className="text-xl text-stretch-text">Consejos de Uso</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {product.usageTips.map((tip, index) => (
                      <div key={index} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <p className="text-stretch-muted-text">{tip}</p>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="py-20 bg-stretch-muted-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              Productos Relacionados
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Otros productos de nuestra línea premium que podrían interesarte.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedProducts.map((relatedProduct, index) => (
              <motion.div
                key={relatedProduct.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 cursor-pointer overflow-hidden">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={relatedProduct.image}
                      alt={relatedProduct.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="text-lg font-semibold text-stretch-text group-hover:text-stretch-blue transition-colors duration-300 mb-3">
                      {relatedProduct.name}
                    </h3>
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-stretch-orange">
                        {relatedProduct.price}
                      </span>
                      <Button
                        onClick={() => onNavigate('product', relatedProduct.id)}
                        size="sm"
                        className="bg-stretch-blue hover:bg-stretch-blue-dark text-white transition-colors duration-300"
                      >
                        Ver Detalles
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-stretch-bg">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold text-stretch-text mb-6">
              ¿Interesado en Este Producto?
            </h2>
            <p className="text-xl text-stretch-muted-text mb-8">
              Contáctanos para obtener más información, precios especiales para distribuidores o para realizar un pedido.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 bg-stretch-blue hover:bg-stretch-blue-dark text-white rounded-lg transition-colors duration-300 font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Solicitar Información
              </motion.button>
              <motion.button
                onClick={() => onNavigate('products')}
                className="px-8 py-4 border-2 border-stretch-orange text-stretch-orange hover:bg-stretch-orange hover:text-white rounded-lg transition-colors duration-300 font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Ver Más Productos
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}