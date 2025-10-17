import { Leaf, Recycle, Zap, Droplets, Award, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { motion } from 'motion/react';

interface SustainabilityProps {
  onNavigate: (page: string) => void;
}

export function Sustainability({ onNavigate }: SustainabilityProps) {
  const initiatives = [
    {
      icon: Zap,
      title: 'Energía Renovable',
      description: 'Transición al 100% de fuentes de energía renovable en todas nuestras instalaciones para 2025.',
      progress: 75,
      color: '#FFC72C'
    },
    {
      icon: Droplets,
      title: 'Conservación del Agua',
      description: 'Sistemas avanzados de reciclaje de agua que reducen el consumo en un 40% desde 2020.',
      progress: 85,
      color: '#004AAD'
    },
    {
      icon: Recycle,
      title: 'Reducción de Residuos',
      description: 'Iniciativa cero residuos a vertedero con 95% de materiales reciclados o reutilizados.',
      progress: 95,
      color: '#FF6F20'
    }
  ];

  const certifications = [
    {
      name: 'USDA Orgánico',
      status: 'Certificado',
      description: 'Certificación orgánica para nuestra línea de productos premium'
    },
    {
      name: 'ISO 14001',
      status: 'Certificado',
      description: 'Certificación de sistemas de gestión ambiental'
    },
    {
      name: 'Energy Star',
      status: 'Certificado',
      description: 'Certificación de eficiencia energética para nuestras instalaciones'
    },
    {
      name: 'Fair Trade',
      status: 'En Proceso',
      description: 'Certificación de comercio justo para nuestros proveedores'
    }
  ];

  const projects = [
    {
      title: 'Programa de Agricultura Sostenible',
      description: 'Trabajamos directamente con 150+ agricultores locales para implementar prácticas agrícolas sostenibles que mejoran la calidad del suelo y reducen el uso de pesticidas.',
      impact: 'Reducción del 30% en uso de pesticidas',
      image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMGFncmljdWx0dXJlfGVufDF8fHx8MTc1NzYwNTg2OXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Innovación en Empaque Sostenible',
      description: 'Desarrollo de empaques biodegradables y reciclables al 100%, reduciendo significativamente nuestro impacto ambiental en el ciclo de vida del producto.',
      impact: 'Reducción del 50% en residuos de empaque',
      image: 'https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJsZSUyMHBhY2thZ2luZ3xlbnwxfHx8fDE3NTc2MDU4NzV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      title: 'Energía Solar en Instalaciones',
      description: 'Instalación de paneles solares de última generación que cubren el 75% de nuestras necesidades energéticas, con planes de llegar al 100% para 2025.',
      impact: 'Reducción del 60% en emisiones de CO2',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb2xhciUyMHBhbmVscyUyMGluZHVzdHJpYWx8ZW58MXx8fHwxNzU3NjA1ODgxfDA&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  const stats = [
    { label: 'Reducción en Consumo de Agua', value: '40%', icon: Droplets },
    { label: 'Materiales Reciclados', value: '95%', icon: Recycle },
    { label: 'Energía Renovable', value: '75%', icon: Zap },
    { label: 'Reducción de CO2', value: '60%', icon: Leaf }
  ];

  return (
    <div className="pt-16 bg-stretch-bg transition-colors duration-300">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-stretch-muted-bg via-stretch-bg to-stretch-muted-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              Compromiso Sustentable
            </h1>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto leading-relaxed">
              Construyendo un futuro más verde para las próximas generaciones a través de innovación, 
              responsabilidad ambiental y prácticas sostenibles en cada aspecto de nuestro negocio.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-stretch-text">
                Nuestro Compromiso con el Planeta
              </h2>
              <p className="text-lg text-stretch-muted-text mb-6 leading-relaxed">
                En Stretch, entendemos que la sustentabilidad no es solo una responsabilidad, sino una 
                oportunidad para innovar y crear valor a largo plazo. Nuestras iniciativas ambientales 
                abarcan desde la reducción de emisiones hasta la conservación de recursos naturales.
              </p>
              <p className="text-lg text-stretch-muted-text leading-relaxed">
                Trabajamos activamente con proveedores, comunidades y organizaciones ambientales para 
                crear un impacto positivo duradero que va más allá de nuestras operaciones directas.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGVuZXJneSUyMHN1c3RhaW5hYmlsaXR5fGVufDF8fHx8MTc1NzYwNTg4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Prácticas sustentables Stretch"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-green-500/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-stretch-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="rounded-3xl p-12 text-white relative overflow-hidden shadow-2xl bg-gradient-to-r from-green-600 via-stretch-blue to-green-500"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-stretch-blue/20"></div>
            <div className="relative text-center">
              <motion.div 
                className="mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-bold mb-4">Impacto Ambiental Medible</h2>
                <p className="text-xl opacity-90 max-w-2xl mx-auto">
                  Resultados concretos de nuestras iniciativas de sustentabilidad
                </p>
              </motion.div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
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
                    className="group text-center"
                  >
                    <stat.icon className="h-8 w-8 mx-auto mb-4 text-stretch-yellow opacity-80 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="text-4xl md:text-5xl font-bold mb-2 group-hover:text-stretch-yellow transition-colors duration-300">
                      {stat.value}
                    </div>
                    <div className="text-lg opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Initiatives Section */}
      <section className="py-20 bg-gradient-to-b from-stretch-bg to-stretch-muted-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              Nuestras Iniciativas Clave
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Programas específicos que están transformando nuestras operaciones hacia un futuro más sostenible.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {initiatives.map((initiative, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 h-full">
                  <CardHeader className="text-center pb-4">
                    <motion.div 
                      className="w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: initiative.color }}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <initiative.icon className="h-10 w-10 text-white" />
                    </motion.div>
                    <CardTitle className="text-xl text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                      {initiative.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <p className="text-stretch-muted-text mb-6 leading-relaxed">
                      {initiative.description}
                    </p>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center text-sm">
                        <span className="text-stretch-muted-text">Progreso</span>
                        <span className="font-bold text-stretch-text">{initiative.progress}%</span>
                      </div>
                      <Progress 
                        value={initiative.progress} 
                        className="h-3"
                        style={{ 
                          '--progress-background': initiative.color 
                        } as React.CSSProperties}
                      />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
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
              Proyectos Destacados
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Iniciativas específicas que están generando un impacto positivo tangible en nuestro entorno.
            </p>
          </motion.div>

          <div className="space-y-12">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-2xl transition-all duration-500 overflow-hidden group">
                  <div className={`grid grid-cols-1 lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    <div className={`relative ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                      <ImageWithFallback
                        src={project.image}
                        alt={project.title}
                        className="w-full h-64 lg:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                      <Badge 
                        className="absolute top-4 right-4 bg-green-500 text-white border-none"
                      >
                        {project.impact}
                      </Badge>
                    </div>
                    <CardContent className={`p-8 lg:p-12 flex flex-col justify-center ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                      <h3 className="text-2xl font-bold mb-4 text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                        {project.title}
                      </h3>
                      <p className="text-lg text-stretch-muted-text leading-relaxed mb-6">
                        {project.description}
                      </p>
                      <div className="flex items-center">
                        <CheckCircle className="h-5 w-5 text-green-500 mr-2" />
                        <span className="font-medium text-stretch-text">
                          Impacto: {project.impact}
                        </span>
                      </div>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-20 bg-stretch-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              Certificaciones y Reconocimientos
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Validación externa de nuestro compromiso con la excelencia ambiental y social.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 h-full text-center">
                  <CardContent className="p-6">
                    <div className="w-16 h-16 rounded-full mx-auto mb-4 bg-gradient-to-br from-stretch-blue to-stretch-blue-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Award className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2 text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                      {cert.name}
                    </h3>
                    <Badge 
                      variant={cert.status === 'Certificado' ? 'default' : 'secondary'}
                      className={`mb-3 ${cert.status === 'Certificado' ? 'bg-green-500 text-white' : 'bg-stretch-yellow text-stretch-blue'}`}
                    >
                      {cert.status}
                    </Badge>
                    <p className="text-sm text-stretch-muted-text leading-relaxed">
                      {cert.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Future Goals Section */}
      <section className="py-20 bg-gradient-to-b from-stretch-bg to-stretch-muted-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-stretch-blue-dark to-stretch-blue bg-clip-text text-transparent">
              Objetivos 2030
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Nuestros compromisos ambiciosos para la próxima década hacia un futuro completamente sostenible.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: 'Carbono Neutral',
                description: 'Lograr operaciones completamente neutras en carbono para 2030',
                target: '100%',
                icon: Leaf
              },
              {
                title: 'Energía Renovable',
                description: 'Transición completa a fuentes de energía 100% renovables',
                target: '100%',
                icon: Zap
              },
              {
                title: 'Economía Circular',
                description: 'Implementar modelo de economía circular en todos los procesos',
                target: '100%',
                icon: Recycle
              }
            ].map((goal, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 h-full text-center">
                  <CardContent className="p-8">
                    <div className="w-20 h-20 rounded-full mx-auto mb-6 bg-gradient-to-br from-green-500 to-green-600 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <goal.icon className="h-10 w-10 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                      {goal.title}
                    </h3>
                    <p className="text-stretch-muted-text leading-relaxed mb-4">
                      {goal.description}
                    </p>
                    <div className="text-3xl font-bold text-green-500 mb-2">
                      {goal.target}
                    </div>
                    <Badge className="bg-green-100 text-green-700 border-green-200">
                      Meta 2030
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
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
              Únete a Nuestro Compromiso Verde
            </h2>
            <p className="text-xl text-stretch-muted-text mb-8">
              Descubre cómo puedes ser parte de nuestra misión de crear un futuro más sostenible.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors duration-300 font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Colabora Con Nosotros
              </motion.button>
              <motion.button
                onClick={() => onNavigate('about')}
                className="px-8 py-4 border-2 border-stretch-blue text-stretch-blue hover:bg-stretch-blue hover:text-white rounded-lg transition-colors duration-300 font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Conoce Más Sobre Stretch
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}