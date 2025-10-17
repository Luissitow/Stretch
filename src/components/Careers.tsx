import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Users, 
  Heart, 
  TrendingUp, 
  Clock, 
  MapPin, 
  GraduationCap,
  Briefcase,
  Star,
  Award,
  Shield,
  Coffee
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CareersProps {
  onNavigate: (page: string) => void;
}

export function Careers({ onNavigate }: CareersProps) {
  const benefits = [
    {
      icon: Heart,
      title: "Seguro Médico Integral",
      description: "Cobertura completa para ti y tu familia"
    },
    {
      icon: TrendingUp,
      title: "Crecimiento Profesional",
      description: "Oportunidades de desarrollo y promoción"
    },
    {
      icon: Clock,
      title: "Horarios Flexibles",
      description: "Balance entre vida personal y laboral"
    },
    {
      icon: GraduationCap,
      title: "Capacitación Continua",
      description: "Programas de formación y certificaciones"
    },
    {
      icon: Award,
      title: "Reconocimientos",
      description: "Programas de incentivos y bonificaciones"
    },
    {
      icon: Shield,
      title: "Seguridad Laboral",
      description: "Ambiente de trabajo seguro y protegido"
    }
  ];

  const openPositions = [
    {
      id: 1,
      title: "Ingeniero de Procesos Alimentarios",
      department: "Producción",
      location: "Planta Principal",
      type: "Tiempo Completo",
      experience: "3-5 años",
      description: "Optimizar procesos de producción y garantizar calidad en líneas de enlatado.",
      requirements: ["Ingeniería en Alimentos", "Experiencia en manufactura", "Conocimientos de HACCP"]
    },
    {
      id: 2,
      title: "Especialista en Control de Calidad",
      department: "Calidad",
      location: "Laboratorio Central",
      type: "Tiempo Completo",
      experience: "2-4 años",
      description: "Supervisar estándares de calidad y realizar análisis microbiológicos.",
      requirements: ["QFB o Ing. Alimentos", "Experiencia en laboratorio", "Conocimientos ISO"]
    },
    {
      id: 3,
      title: "Coordinador de Sustentabilidad",
      department: "Medio Ambiente",
      location: "Oficinas Corporativas",
      type: "Tiempo Completo",
      experience: "2-3 años",
      description: "Desarrollar e implementar iniciativas de sustentabilidad y eficiencia energética.",
      requirements: ["Ing. Ambiental", "Proyectos sostenibles", "Certificaciones verdes"]
    },
    {
      id: 4,
      title: "Analista de Ventas",
      department: "Comercial",
      location: "Oficinas Corporativas",
      type: "Tiempo Completo",
      experience: "1-3 años",
      description: "Analizar tendencias de mercado y apoyar estrategias comerciales.",
      requirements: ["LAE o Mercadotecnia", "Excel avanzado", "Análisis de datos"]
    },
    {
      id: 5,
      title: "Técnico de Mantenimiento",
      department: "Mantenimiento",
      location: "Planta Principal",
      type: "Tiempo Completo",
      experience: "1-2 años",
      description: "Mantenimiento preventivo y correctivo de equipos de producción.",
      requirements: ["Técnico mecánico", "Mantenimiento industrial", "Soldadura"]
    },
    {
      id: 6,
      title: "Practicante de Recursos Humanos",
      department: "Recursos Humanos",
      location: "Oficinas Corporativas",
      type: "Medio Tiempo",
      experience: "Estudiante",
      description: "Apoyo en procesos de reclutamiento y administración de personal.",
      requirements: ["Estudiante RRHH", "Disponibilidad matutina", "Proactivo"]
    }
  ];

  const testimonials = [
    {
      name: "Ana García",
      position: "Ingeniera de Calidad",
      years: "3 años en Stretch",
      image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc1NzYwNTg1MXww&ixlib=rb-4.1.0&q=80&w=1080",
      quote: "Stretch me ha dado oportunidades increíbles de crecimiento. El ambiente familiar y el compromiso con la calidad hacen que cada día sea motivante."
    },
    {
      name: "Carlos Mendoza",
      position: "Supervisor de Producción",
      years: "5 años en Stretch",
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMG1hbnxlbnwxfHx8fDE3NTc2MDU4NDV8MA&ixlib=rb-4.1.0&q=80&w=1080",
      quote: "La empresa realmente invierte en su gente. He podido certificarme en nuevas tecnologías y liderar proyectos importantes de automatización."
    },
    {
      name: "María Torres",
      position: "Analista de Sustentabilidad",
      years: "2 años en Stretch",
      image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJ1c2luZXNzJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc1NzYwNTg5M3ww&ixlib=rb-4.1.0&q=80&w=1080",
      quote: "Trabajar en Stretch significa ser parte de algo más grande. Nuestros proyectos de sustentabilidad realmente están haciendo la diferencia."
    }
  ];

  const companyStats = [
    { value: "200+", label: "Empleados", icon: Users },
    { value: "50+", label: "Años de Historia", icon: Star },
    { value: "95%", label: "Satisfacción Laboral", icon: Heart },
    { value: "40+", label: "Horas de Capacitación/Año", icon: GraduationCap }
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
              Únete a Nuestro Equipo
            </h1>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto leading-relaxed">
              Construye tu carrera en una empresa que valora la innovación, el crecimiento personal 
              y el compromiso con la excelencia. Descubre oportunidades emocionantes en Stretch.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-stretch-text">
                ¿Por Qué Elegir Stretch?
              </h2>
              <p className="text-lg text-stretch-muted-text mb-6 leading-relaxed">
                En Stretch, no solo ofrecemos empleos, creamos carreras. Somos una empresa familiar 
                que ha crecido durante más de 50 años manteniendo nuestros valores de respeto, 
                innovación y compromiso con nuestro equipo.
              </p>
              <p className="text-lg text-stretch-muted-text leading-relaxed">
                Nuestros empleados son nuestro activo más valioso. Invertimos en su desarrollo 
                profesional, bienestar personal y crecimiento a largo plazo dentro de la organización.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwd29yayUyMG9mZmljZXxlbnwxfHx8fDE3NTc2MDU4OTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Equipo de trabajo Stretch"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stretch-blue/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Company Stats */}
      <section className="py-20 bg-stretch-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="rounded-3xl p-12 text-white relative overflow-hidden shadow-2xl bg-gradient-to-r from-stretch-blue via-stretch-blue-light to-stretch-orange"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-stretch-blue/20 to-stretch-orange/20"></div>
            <div className="relative text-center">
              <motion.div 
                className="mb-12"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl font-bold mb-4">Stretch en Números</h2>
                <p className="text-xl opacity-90 max-w-2xl mx-auto">
                  Una familia de más de 200 profesionales comprometidos con la excelencia
                </p>
              </motion.div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {companyStats.map((stat, index) => (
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

      {/* Benefits Section */}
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
              Beneficios y Ventajas
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Cuidamos a nuestro equipo con un paquete integral de beneficios diseñado para tu bienestar y crecimiento.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 h-full">
                  <CardContent className="p-8 text-center">
                    <motion.div 
                      className="w-20 h-20 rounded-full mx-auto mb-6 bg-gradient-to-br from-stretch-blue to-stretch-blue-dark flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <benefit.icon className="h-10 w-10 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-4 text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                      {benefit.title}
                    </h3>
                    <p className="text-stretch-muted-text leading-relaxed">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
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
              Posiciones Abiertas
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Encuentra la oportunidad perfecta para desarrollar tu carrera profesional en Stretch.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {openPositions.map((position, index) => (
              <motion.div
                key={position.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 h-full">
                  <CardHeader>
                    <div className="flex justify-between items-start mb-4">
                      <div className="flex-1">
                        <CardTitle className="text-xl text-stretch-text group-hover:text-stretch-blue transition-colors duration-300 mb-2">
                          {position.title}
                        </CardTitle>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge className="bg-stretch-blue text-white">
                            {position.department}
                          </Badge>
                          <Badge variant="outline" className="border-stretch-orange text-stretch-orange">
                            {position.type}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-stretch-muted-text">
                      {position.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center text-sm text-stretch-muted-text">
                        <MapPin className="h-4 w-4 mr-2 text-stretch-orange" />
                        {position.location}
                      </div>
                      <div className="flex items-center text-sm text-stretch-muted-text">
                        <Briefcase className="h-4 w-4 mr-2 text-stretch-blue" />
                        Experiencia: {position.experience}
                      </div>
                      
                      <div>
                        <h4 className="font-medium text-stretch-text mb-2">Requisitos:</h4>
                        <ul className="text-sm text-stretch-muted-text space-y-1">
                          {position.requirements.map((req, reqIndex) => (
                            <li key={reqIndex} className="flex items-center">
                              <div className="w-1.5 h-1.5 bg-stretch-blue rounded-full mr-2"></div>
                              {req}
                            </li>
                          ))}
                        </ul>
                      </div>
                      
                      <Button 
                        className="w-full mt-4 bg-stretch-blue hover:bg-stretch-blue-dark text-white transition-colors duration-300"
                        onClick={() => onNavigate('contact')}
                      >
                        Aplicar Ahora
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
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
              Voces de Nuestro Equipo
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Escucha las experiencias de nuestros colaboradores y descubre por qué Stretch es un gran lugar para trabajar.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 h-full">
                  <CardContent className="p-8 text-center">
                    <div className="relative mb-6">
                      <ImageWithFallback
                        src={testimonial.image}
                        alt={testimonial.name}
                        className="w-20 h-20 rounded-full mx-auto object-cover shadow-lg group-hover:scale-110 transition-transform duration-300"
                      />
                      <div className="absolute -top-2 -right-2 w-8 h-8 bg-stretch-yellow rounded-full flex items-center justify-center">
                        <Star className="h-4 w-4 text-stretch-blue" />
                      </div>
                    </div>
                    <blockquote className="text-stretch-muted-text italic mb-6 leading-relaxed">
                      "{testimonial.quote}"
                    </blockquote>
                    <div>
                      <h4 className="font-semibold text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                        {testimonial.name}
                      </h4>
                      <p className="text-sm text-stretch-orange mb-1">
                        {testimonial.position}
                      </p>
                      <p className="text-xs text-stretch-muted-text">
                        {testimonial.years}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture Section */}
      <section className="py-20 bg-gradient-to-b from-stretch-bg to-stretch-muted-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6 text-stretch-text">
                Nuestra Cultura
              </h2>
              <p className="text-lg text-stretch-muted-text mb-6 leading-relaxed">
                En Stretch, promovemos un ambiente de trabajo inclusivo donde cada voz es escuchada 
                y valorada. Nuestra cultura se basa en el respeto mutuo, la colaboración y el 
                compromiso compartido con la excelencia.
              </p>
              <div className="space-y-4">
                {[
                  "Ambiente familiar y colaborativo",
                  "Innovación y mejora continua",
                  "Diversidad e inclusión",
                  "Responsabilidad social y ambiental"
                ].map((item, index) => (
                  <div key={index} className="flex items-center">
                    <div className="w-2 h-2 bg-stretch-blue rounded-full mr-3"></div>
                    <span className="text-stretch-muted-text">{item}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwY3VsdHVyZSUyMG9mZmljZXxlbnwxfHx8fDE3NTc2MDU5MDV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Cultura empresarial Stretch"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stretch-orange/20 to-transparent rounded-2xl"></div>
            </motion.div>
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
              ¿Listo para Unirte a la Familia Stretch?
            </h2>
            <p className="text-xl text-stretch-muted-text mb-8">
              Envíanos tu CV y comienza el proceso para formar parte de nuestro equipo de trabajo.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 bg-stretch-blue hover:bg-stretch-blue-dark text-white rounded-lg transition-colors duration-300 font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Enviar CV
              </motion.button>
              <motion.button
                onClick={() => onNavigate('about')}
                className="px-8 py-4 border-2 border-stretch-orange text-stretch-orange hover:bg-stretch-orange hover:text-white rounded-lg transition-colors duration-300 font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Conoce Más Sobre Nosotros
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}