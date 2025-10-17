import { Users, Target, Heart, MapPin, Calendar, Award } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useState } from 'react';

interface AboutProps {
  onNavigate: (page: string) => void;
}

export function About({ onNavigate }: AboutProps) {
  const [hoveredMilestone, setHoveredMilestone] = useState<number | null>(null);

  const values = [
    {
      icon: Award,
      title: 'Excelencia en Calidad',
      description: 'Mantenemos los más altos estándares en cada aspecto de nuestro procesamiento de alimentos, desde el abastecimiento hasta el empaque.',
      color: '#004AAD'
    },
    {
      icon: Heart,
      title: 'Salud y Seguridad',
      description: 'Comprometidos a proporcionar alimentos seguros y nutritivos que apoyen estilos de vida saludables para las familias.',
      color: '#FF6F20'
    },
    {
      icon: Target,
      title: 'Innovación',
      description: 'Invirtiendo continuamente en tecnología de vanguardia para mejorar nuestros productos y procesos.',
      color: '#FFC72C'
    }
  ];

  const milestones = [
    { 
      year: '1970', 
      event: 'Fundación de Stretch Procesamiento de Alimentos',
      image: 'https://images.unsplash.com/photo-1582222173121-715fe6b41140?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW50YWdlJTIwZm9vZCUyMGZhY3RvcnklMjAxOTcwfGVufDF8fHx8MTc1NzYwNTgwN3ww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Iniciamos como una pequeña empresa familiar con la visión de proporcionar alimentos de calidad. Con apenas 10 empleados y una instalación modesta, comenzamos nuestro viaje en el procesamiento de elote, sentando las bases de lo que se convertiría en una empresa líder en la industria.'
    },
    { 
      year: '1985', 
      event: 'Instalación de la primera línea de procesamiento automatizada',
      image: 'https://images.unsplash.com/photo-1737130876690-dd359c843a3e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmb29kJTIwcHJvY2Vzc2luZyUyMG1hY2hpbmVyeSUyMDE5ODV8ZW58MXx8fHwxNzU3NjA1ODE1fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Revolucionamos nuestro proceso de producción con la primera línea automatizada de la región. Esta inversión aumentó nuestra capacidad en 300% y mejoró significativamente la consistencia de nuestros productos, estableciendo nuevos estándares de calidad en la industria.'
    },
    { 
      year: '1995', 
      event: 'Obtención de la certificación ISO 9001',
      image: 'https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjZXJ0aWZpY2F0aW9uJTIwSVNPJTIwOTAwMXxlbnwxfHx8fDE3NTc2MDU4MjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Nos convertimos en la primera empresa de procesamiento de alimentos en la región en obtener la certificación ISO 9001, demostrando nuestro compromiso con la gestión de calidad. Este logro validó nuestros procesos y fortaleció la confianza de nuestros clientes.'
    },
    { 
      year: '2005', 
      event: 'Expansión a nuevas categorías de productos',
      image: 'https://images.unsplash.com/photo-1563379091339-03246963d4d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcHJvZHVjdGlvbiUyMGV4cGFuc2lvbiUyMDIwMDV8ZW58MXx8fHwxNzU3NjA1ODI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Ampliamos nuestro portafolio más allá del elote para incluir una gama completa de verduras, salsas y frutas enlatadas. Esta diversificación nos permitió servir mejor a nuestros clientes y posicionarnos como un proveedor integral de alimentos procesados.'
    },
    { 
      year: '2015', 
      event: 'Implementación de prácticas de sustentabilidad',
      image: 'https://images.unsplash.com/photo-1556075798-4825dfaaf498?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXN0YWluYWJpbGl0eSUyMGZvb2QlMjBwcm9kdWN0aW9uJTIwMjAxNXxlbnwxfHx8fDE3NTc2MDU4MzN8MA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Lanzamos nuestro programa integral de sustentabilidad, incluyendo reducción de desperdicios, conservación de agua y energías renovables. Estas iniciativas redujeron nuestro impacto ambiental en 40% y nos establecieron como líderes en responsabilidad corporativa.'
    },
    { 
      year: '2024', 
      event: 'Liderazgo en innovación y tecnología alimentaria',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBmb29kJTIwdGVjaG5vbG9neSUyMDIwMjR8ZW58MXx8fHwxNzU3NjA1ODM5fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Hoy en día, continuamos innovando con tecnología de punta en procesamiento de alimentos, manteniendo nuestro compromiso con la calidad, sustentabilidad y excelencia. Con más de 200 empleados y presencia nacional, seguimos siendo la empresa familiar que inició hace más de 50 años.'
    }
  ];

  const teamMembers = [
    {
      name: 'Carlos Mendoza',
      position: 'Director General',
      description: 'Con más de 25 años de experiencia en la industria alimentaria, Carlos lidera la visión estratégica de Stretch.',
      image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMGV4ZWN1dGl2ZSUyMG1hbnxlbnwxfHx8fDE3NTc2MDU4NDV8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'María Elena Torres',
      position: 'Directora de Calidad',
      description: 'Experta en seguridad alimentaria con certificaciones internacionales, garantiza los más altos estándares de calidad.',
      image: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHdvbWFuJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc1NzYwNTg1MXww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Roberto Fernández',
      position: 'Director de Producción',
      description: 'Ingeniero con especialización en procesos automatizados, optimiza la eficiencia de nuestras operaciones.',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1hbiUyMHByb2Zlc3Npb25hbHxlbnwxfHx8fDE3NTc2MDU4NTd8MA&ixlib=rb-4.1.0&q=80&w=1080'
    }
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
              Nuestra Historia
            </h1>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto leading-relaxed">
              Más de cinco décadas de excelencia en procesamiento de alimentos, construyendo confianza 
              y entregando calidad a familias en todo el país.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-stretch-text">
                De Raíces Familiares a Líder Nacional
              </h2>
              <p className="text-lg text-stretch-muted-text mb-6 leading-relaxed">
                Lo que comenzó en 1970 como una pequeña empresa familiar se ha convertido en una de las 
                principales empresas de procesamiento de alimentos del país. Nuestra pasión por la calidad 
                y la innovación nos ha llevado a ser reconocidos como líderes en la industria.
              </p>
              <p className="text-lg text-stretch-muted-text leading-relaxed">
                Hoy en día, procesamos más de 500 millones de latas anualmente, empleamos a más de 200 
                personas y servimos a distribuidores en 48 estados, manteniendo siempre nuestros valores 
                familiares de integridad, calidad y compromiso con la comunidad.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1556075798-4825dfaaf498?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb29kJTIwcHJvY2Vzc2luZyUyMGZhY3Rvcnl8ZW58MXx8fHwxNzU3NjA1ODYzfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Instalaciones modernas de Stretch"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stretch-blue/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission, Vision & Values */}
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
              Nuestros Valores Fundamentales
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Los principios que guían cada decisión y acción en Stretch, desde el campo hasta tu mesa.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="glass-card hover:glass-strong hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 h-full">
                  <CardContent className="p-8 text-center">
                    <motion.div 
                      className="w-20 h-20 rounded-full mx-auto mb-6 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300"
                      style={{ backgroundColor: value.color }}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <value.icon className="h-10 w-10 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-4 text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                      {value.title}
                    </h3>
                    <p className="text-stretch-muted-text leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>

          {/* Mission and Vision */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover:glass-strong p-8 h-full transition-all duration-300">
                <div className="flex items-center mb-6">
                  <Target className="h-8 w-8 mr-4 text-stretch-blue" />
                  <h3 className="text-2xl font-bold text-stretch-text">Nuestra Misión</h3>
                </div>
                <p className="text-lg text-stretch-muted-text leading-relaxed">
                  Proporcionar a las familias alimentos enlatados y procesados de la más alta calidad, 
                  manteniendo prácticas sustentables que protejan nuestro medio ambiente para las 
                  futuras generaciones, mientras apoyamos a las comunidades donde operamos.
                </p>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="glass-card hover:glass-strong p-8 h-full transition-all duration-300">
                <div className="flex items-center mb-6">
                  <Users className="h-8 w-8 mr-4 text-stretch-orange" />
                  <h3 className="text-2xl font-bold text-stretch-text">Nuestra Visión</h3>
                </div>
                <p className="text-lg text-stretch-muted-text leading-relaxed">
                  Ser el nombre más confiable en procesamiento de alimentos a nivel nacional, conocido 
                  por nuestro compromiso inquebrantable con la calidad, sustentabilidad e innovación, 
                  liderando el futuro de la industria alimentaria.
                </p>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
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
              Nuestro Camino
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Un viaje de más de cinco décadas marcado por innovación, crecimiento y compromiso con la excelencia.
            </p>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-stretch-blue via-stretch-orange to-stretch-blue hidden lg:block"></div>
            
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                className={`relative mb-12 lg:mb-20 ${index % 2 === 0 ? 'lg:pr-1/2' : 'lg:pl-1/2 lg:ml-auto'}`}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
                onMouseEnter={() => setHoveredMilestone(index)}
                onMouseLeave={() => setHoveredMilestone(null)}
              >
                {/* Timeline Dot */}
                <div className={`absolute top-8 w-6 h-6 rounded-full border-4 border-stretch-bg z-10 hidden lg:block ${
                  index % 2 === 0 ? 'right-0 transform translate-x-1/2' : 'left-0 transform -translate-x-1/2'
                } ${hoveredMilestone === index ? 'bg-stretch-orange scale-150' : 'bg-stretch-blue'} transition-all duration-300`}></div>

                <Card className={`glass-card hover:glass-strong hover:shadow-2xl transition-all duration-500 overflow-hidden group ${
                  hoveredMilestone === index ? 'transform scale-105 glass-strong shadow-2xl' : ''
                } ${index % 2 === 0 ? 'lg:mr-8' : 'lg:ml-8'}`}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                    <div className={`relative ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                      <ImageWithFallback
                        src={milestone.image}
                        alt={milestone.event}
                        className="w-full h-64 md:h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                    </div>
                    <CardContent className={`p-8 ${index % 2 === 0 ? 'md:order-2' : 'md:order-1'} flex flex-col justify-center`}>
                      <div className="flex items-center mb-4">
                        <Calendar className="h-6 w-6 mr-3 text-stretch-orange" />
                        <span className="text-2xl font-bold bg-gradient-to-r from-stretch-blue to-stretch-blue-dark bg-clip-text text-transparent">
                          {milestone.year}
                        </span>
                      </div>
                      <h3 className="text-xl font-semibold mb-4 text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                        {milestone.event}
                      </h3>
                      <p className="text-stretch-muted-text leading-relaxed">
                        {milestone.description}
                      </p>
                    </CardContent>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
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
              Nuestro Equipo Directivo
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Líderes experimentados que guían Stretch hacia un futuro de innovación y excelencia continua.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 overflow-hidden">
                  <div className="relative">
                    <ImageWithFallback
                      src={member.image}
                      alt={member.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="text-xl font-semibold mb-2 text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                      {member.name}
                    </h3>
                    <p className="text-lg font-medium text-stretch-orange mb-3">
                      {member.position}
                    </p>
                    <p className="text-stretch-muted-text leading-relaxed">
                      {member.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats and Achievements */}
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
                  Cinco décadas de crecimiento constante y compromiso con la excelencia
                </p>
              </motion.div>
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                {[
                  { number: '50+', label: 'Años de Experiencia', icon: Calendar },
                  { number: '500M+', label: 'Latas Producidas Anualmente', icon: Award },
                  { number: '200+', label: 'Empleados Comprometidos', icon: Users },
                  { number: '48', label: 'Estados Atendidos', icon: MapPin }
                ].map((stat, index) => (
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
              ¿Quieres Ser Parte de Nuestra Historia?
            </h2>
            <p className="text-xl text-stretch-muted-text mb-8">
              Únete a nuestra familia y descubre las oportunidades de crecimiento profesional en Stretch.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                onClick={() => onNavigate('careers')}
                className="px-8 py-4 bg-stretch-blue hover:bg-stretch-blue-dark text-white rounded-lg transition-colors duration-300 font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Ver Oportunidades de Carrera
              </motion.button>
              <motion.button
                onClick={() => onNavigate('sustainability')}
                className="px-8 py-4 border-2 border-stretch-orange text-stretch-orange hover:bg-stretch-orange hover:text-white rounded-lg transition-colors duration-300 font-medium"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Conoce Nuestro Compromiso
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}