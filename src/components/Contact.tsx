import { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, Building2, Users, Briefcase } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { motion } from 'motion/react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ContactProps {
  onNavigate: (page: string) => void;
}

export function Contact({ onNavigate }: ContactProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    subject: '',
    inquiryType: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Contact form submitted:', formData);
    alert('¡Gracias por tu mensaje! Te responderemos en 24 horas.');
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      company: '',
      subject: '',
      inquiryType: '',
      message: ''
    });
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSelectChange = (name: string, value: string) => {
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const contactInfo = [
    {
      icon: Phone,
      title: 'Teléfono',
      details: ['+52 (55) 1234-5678', '+52 (55) 1234-5679 (Ventas)'],
      color: 'text-stretch-blue'
    },
    {
      icon: Mail,
      title: 'Email',
      details: ['info@stretch.com', 'ventas@stretch.com'],
      color: 'text-stretch-orange'
    },
    {
      icon: MapPin,
      title: 'Dirección',
      details: ['Av. Industrial 123', 'Valle Alimentario, CDMX 01234'],
      color: 'text-stretch-yellow'
    },
    {
      icon: Clock,
      title: 'Horarios',
      details: ['Lun-Vie: 8:00 AM - 6:00 PM', 'Sáb: 9:00 AM - 2:00 PM'],
      color: 'text-stretch-blue'
    }
  ];

  const distributors = [
    {
      region: 'Zona Norte',
      name: 'Distribuidora Norte S.A.',
      contact: 'Roberto García',
      phone: '+52 (81) 2345-6789',
      email: 'norte@stretch.com',
      states: ['Nuevo León', 'Coahuila', 'Tamaulipas']
    },
    {
      region: 'Zona Centro',
      name: 'Central Alimentos México',
      contact: 'María López',
      phone: '+52 (55) 3456-7890',
      email: 'centro@stretch.com',
      states: ['CDMX', 'Estado de México', 'Morelos']
    },
    {
      region: 'Zona Sur',
      name: 'Distribuidora del Sureste',
      contact: 'Carlos Hernández',
      phone: '+52 (961) 4567-8901',
      email: 'sur@stretch.com',
      states: ['Chiapas', 'Tabasco', 'Campeche']
    },
    {
      region: 'Zona Pacífico',
      name: 'Alimentos del Pacífico',
      contact: 'Ana Morales',
      phone: '+52 (33) 5678-9012',
      email: 'pacifico@stretch.com',
      states: ['Jalisco', 'Nayarit', 'Colima']
    }
  ];

  const inquiryTypes = [
    'Información General',
    'Consulta de Ventas',
    'Soporte Técnico',
    'Oportunidades de Distribución',
    'Recursos Humanos',
    'Sustentabilidad',
    'Medios de Comunicación'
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
              Contáctanos
            </h1>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto leading-relaxed">
              Estamos aquí para ayudarte. Ya sea que tengas preguntas sobre nuestros productos, 
              quieras explorar oportunidades de distribución o necesites soporte técnico.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-stretch-text">
                Conecta con Nuestro Equipo
              </h2>
              <p className="text-lg text-stretch-muted-text mb-6 leading-relaxed">
                Nuestro equipo de expertos está listo para ayudarte con cualquier consulta. 
                Nos comprometemos a responder a todas las comunicaciones dentro de 24 horas hábiles.
              </p>
              <p className="text-lg text-stretch-muted-text leading-relaxed">
                Para consultas urgentes o soporte inmediato, no dudes en llamarnos directamente 
                durante nuestros horarios de atención.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="relative"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHNlcnZpY2UlMjBvZmZpY2V8ZW58MXx8fHwxNzU3NjA1OTExfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Equipo de atención al cliente"
                className="w-full h-96 object-cover rounded-2xl shadow-2xl"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stretch-blue/20 to-transparent rounded-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Info Cards */}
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
              Información de Contacto
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Múltiples formas de conectar con nosotros para tu conveniencia.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {contactInfo.map((info, index) => (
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
                      className={`w-20 h-20 rounded-full mx-auto mb-6 bg-gradient-to-br from-stretch-blue to-stretch-blue-dark flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                    >
                      <info.icon className="h-10 w-10 text-white" />
                    </motion.div>
                    <h3 className="text-xl font-semibold mb-4 text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                      {info.title}
                    </h3>
                    <div className="space-y-2">
                      {info.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-stretch-muted-text">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form and Map */}
      <section className="py-20 bg-gradient-to-b from-stretch-bg to-stretch-muted-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <Card className="bg-stretch-card-bg border-stretch-border shadow-2xl">
                <CardHeader>
                  <CardTitle className="text-2xl font-bold text-stretch-text flex items-center">
                    <Send className="h-6 w-6 mr-3 text-stretch-blue" />
                    Envíanos un Mensaje
                  </CardTitle>
                  <p className="text-stretch-muted-text">
                    Completa el formulario y nos pondremos en contacto contigo pronto.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName" className="text-stretch-text">Nombre *</Label>
                        <Input
                          id="firstName"
                          name="firstName"
                          type="text"
                          value={formData.firstName}
                          onChange={handleInputChange}
                          required
                          className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                          placeholder="Tu nombre"
                        />
                      </div>
                      <div>
                        <Label htmlFor="lastName" className="text-stretch-text">Apellido *</Label>
                        <Input
                          id="lastName"
                          name="lastName"
                          type="text"
                          value={formData.lastName}
                          onChange={handleInputChange}
                          required
                          className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                          placeholder="Tu apellido"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="email" className="text-stretch-text">Email *</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          required
                          className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                          placeholder="tu@email.com"
                        />
                      </div>
                      <div>
                        <Label htmlFor="phone" className="text-stretch-text">Teléfono</Label>
                        <Input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleInputChange}
                          className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                          placeholder="+52 (55) 1234-5678"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="company" className="text-stretch-text">Empresa</Label>
                        <Input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleInputChange}
                          className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                          placeholder="Nombre de tu empresa"
                        />
                      </div>
                      <div>
                        <Label htmlFor="inquiryType" className="text-stretch-text">Tipo de Consulta *</Label>
                        <Select onValueChange={(value) => handleSelectChange('inquiryType', value)}>
                          <SelectTrigger className="bg-stretch-muted-bg border-stretch-border text-stretch-text mt-1">
                            <SelectValue placeholder="Selecciona el tipo" />
                          </SelectTrigger>
                          <SelectContent className="bg-stretch-card-bg border-stretch-border">
                            {inquiryTypes.map((type) => (
                              <SelectItem key={type} value={type} className="text-stretch-text hover:bg-stretch-muted-bg">
                                {type}
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject" className="text-stretch-text">Asunto *</Label>
                      <Input
                        id="subject"
                        name="subject"
                        type="text"
                        value={formData.subject}
                        onChange={handleInputChange}
                        required
                        className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                        placeholder="Breve descripción del asunto"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message" className="text-stretch-text">Mensaje *</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleInputChange}
                        required
                        rows={5}
                        className="bg-stretch-muted-bg border-stretch-border text-stretch-text placeholder:text-stretch-muted-text mt-1"
                        placeholder="Describe tu consulta o mensaje en detalle..."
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
                </CardContent>
              </Card>
            </motion.div>

            {/* Map and Office Info */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Google Maps Placeholder */}
              <Card className="bg-stretch-card-bg border-stretch-border overflow-hidden">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-stretch-text flex items-center">
                    <MapPin className="h-6 w-6 mr-3 text-stretch-orange" />
                    Nuestra Ubicación
                  </CardTitle>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-64 bg-stretch-muted-bg flex items-center justify-center border-t border-stretch-border">
                    <div className="text-center">
                      <MapPin className="h-12 w-12 text-stretch-muted-text mx-auto mb-4" />
                      <p className="text-stretch-muted-text">
                        Mapa interactivo de Google Maps
                      </p>
                      <p className="text-sm text-stretch-muted-text mt-2">
                        Av. Industrial 123, Valle Alimentario, CDMX
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Office Details */}
              <Card className="bg-stretch-card-bg border-stretch-border">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-stretch-text flex items-center">
                    <Building2 className="h-6 w-6 mr-3 text-stretch-blue" />
                    Información de Oficinas
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-stretch-text mb-2">Oficinas Corporativas</h4>
                      <p className="text-stretch-muted-text">Av. Industrial 123, Valle Alimentario</p>
                      <p className="text-stretch-muted-text">Ciudad de México, CDMX 01234</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-stretch-text mb-2">Planta de Producción</h4>
                      <p className="text-stretch-muted-text">Zona Industrial Norte</p>
                      <p className="text-stretch-muted-text">Valle Alimentario, CDMX</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-stretch-text mb-2">Centro de Distribución</h4>
                      <p className="text-stretch-muted-text">Av. Logística 456</p>
                      <p className="text-stretch-muted-text">Estado de México</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Distributors Section */}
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
              Red de Distribuidores
            </h2>
            <p className="text-xl text-stretch-muted-text max-w-3xl mx-auto">
              Encuentra el distribuidor Stretch más cercano a tu ubicación para consultas específicas de tu región.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {distributors.map((distributor, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.8 }}
                viewport={{ once: true }}
              >
                <Card className="bg-stretch-card-bg border-stretch-border hover:shadow-xl transition-all duration-500 group hover:-translate-y-2 h-full">
                  <CardHeader className="text-center pb-4">
                    <div className="w-16 h-16 rounded-full mx-auto mb-4 bg-gradient-to-br from-stretch-orange to-stretch-orange-dark flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                      <Users className="h-8 w-8 text-white" />
                    </div>
                    <CardTitle className="text-lg text-stretch-text group-hover:text-stretch-blue transition-colors duration-300">
                      {distributor.region}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-center space-y-3">
                    <div>
                      <h4 className="font-semibold text-stretch-text">{distributor.name}</h4>
                      <p className="text-sm text-stretch-orange">{distributor.contact}</p>
                    </div>
                    <div className="text-sm text-stretch-muted-text space-y-1">
                      <p className="flex items-center justify-center">
                        <Phone className="h-4 w-4 mr-2" />
                        {distributor.phone}
                      </p>
                      <p className="flex items-center justify-center">
                        <Mail className="h-4 w-4 mr-2" />
                        {distributor.email}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-stretch-muted-text mb-2">Estados atendidos:</p>
                      <div className="flex flex-wrap gap-1 justify-center">
                        {distributor.states.map((state, stateIndex) => (
                          <span
                            key={stateIndex}
                            className="px-2 py-1 bg-stretch-yellow/20 text-stretch-blue text-xs rounded-full"
                          >
                            {state}
                          </span>
                        ))}
                      </div>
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
              ¿Tienes Alguna Pregunta Específica?
            </h2>
            <p className="text-xl text-stretch-muted-text mb-8">
              Nuestros especialistas están listos para ayudarte con consultas técnicas, comerciales o de cualquier otra índole.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                className="px-8 py-4 bg-stretch-blue hover:bg-stretch-blue-dark text-white rounded-lg transition-colors duration-300 font-medium flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Phone className="mr-2 h-5 w-5" />
                Llamar Ahora
              </motion.button>
              <motion.button
                onClick={() => onNavigate('products')}
                className="px-8 py-4 border-2 border-stretch-orange text-stretch-orange hover:bg-stretch-orange hover:text-white rounded-lg transition-colors duration-300 font-medium flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Briefcase className="mr-2 h-5 w-5" />
                Ver Productos
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}