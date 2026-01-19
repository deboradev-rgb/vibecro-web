import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail, Phone, MapPin, Clock, Send, ArrowRight,
  MessageCircle, Zap, Star, ChevronDown, Check, Edit3,
  Navigation, ExternalLink, X
} from 'lucide-react';

interface ContactPageProps {
  onBackToHome: () => void;
}

export default function ContactPage({ onBackToHome }: ContactPageProps) {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', subject: '', message: ''
  });
  const [isLoading, setIsLoading] = useState(false);

  // États pour le formulaire magique
  const [activeField, setActiveField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      alert('Message envoyé avec succès ! Nous vous recontacterons dans les plus brefs délais.');
      setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
    }, 2000);
  };

  const openFieldEditor = (fieldKey: string, currentValue: string = '') => {
    setActiveField(fieldKey);
    setTempValue(currentValue || '');
  };

  const handleValidateField = () => {
    if (activeField && tempValue.trim()) {
      setFormData(prev => ({ ...prev, [activeField]: tempValue.trim() }));
    }
    setTempValue('');
    setActiveField(null);
  };

  const handleCancelEdit = () => {
    setTempValue('');
    setActiveField(null);
  };

  const subjects = [
    "Demande d'information", "Demande de devis", "Support technique",
    "Réclamation", "Partenariat", "Autre"
  ];

  const fields = [
    { key: 'name', label: 'Nom complet', placeholder: 'Votre nom', icon: '👤', type: 'text' },
    { key: 'email', label: 'Email', placeholder: 'votre.email@exemple.com', icon: '✉️', type: 'email' },
    { key: 'phone', label: 'Téléphone', placeholder: '+213 6 00 00 00 00', icon: '📱', type: 'tel' },
    { key: 'message', label: 'Votre message', placeholder: 'Écrivez votre message...', icon: '💬', isTextarea: true },
  ];

  // Particules subtiles
  const ParticlesBackground = () => (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {Array.from({ length: 28 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 bg-[#f44d0b]/20 rounded-full blur-md"
          initial={{ x: Math.random() * window.innerWidth, y: window.innerHeight + 50 }}
          animate={{ y: -200 }}
          transition={{
            duration: Math.random() * 35 + 35,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 15,
          }}
        />
      ))}
    </div>
  );

  const WaveBottom = () => (
    <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-none">
      <svg className="relative block w-full h-32" viewBox="0 0 1440 120" preserveAspectRatio="none">
        <motion.path
          fill="#ffffff"
          opacity={0.95}
          d="M0,60 C320,100 720,20 1440,60 L1440,120 L0,120 Z"
          animate={{
            d: [
              "M0,60 C320,100 720,20 1440,60 L1440,120 Z",
              "M0,70 C400,30 1040,90 1440,70 L1440,120 L0,120 Z",
              "M0,60 C320,100 720,20 1440,60 L1440,120 L0,120 Z",
            ],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
        />
      </svg>
    </div>
  );

  const contactInfo = [
    { icon: Phone, title: "Numéro Téléphone", content: "05 59 58 43 83", description: "Disponibilité : 7/7 24h24", color: "#246475" },
    { icon: Mail, title: "Email Principal", content: "tawssilgo@gmail.com", description: "Réponse sous 1h", color: "#246475" },
    { icon: MapPin, title: "Siège Social", content: "Promotion Hawa Ain Naadja Kadima", description: "Gue de Constantine, Algérie", color: "#246475" }
  ];

  const stats = [
    { number: "24/7", label: "Support disponible", icon: Clock },
    { number: "1h", label: "Délai réponse moyen", icon: Zap },
    { number: "98%", label: "Satisfaction client", icon: Star }
  ];

  return (
    <>
      <ParticlesBackground />

      <div className="relative bg-gradient-to-b from-slate-50 to-white">
        {/* HERO - Image à gauche, texte à droite */}
        <section className="relative pt-12 pb-16 lg:pb-24 min-h-[80vh] flex items-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=2069&q=80")' }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/40" />
          </div>
          <WaveBottom />

          <motion.div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 border border-white/20 mb-8 ml-4 lg:ml-0">
              <MessageCircle className="w-5 h-5 text-[#FF6B35]" />
              <span className="text-sm font-semibold">Support 24/7</span>
            </motion.div>

            <div className="flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 mb-8">
              {/* Image à GAUCHE */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="lg:w-1/2 flex justify-center order-1 lg:order-1"
              >
                <div className="relative w-full max-w-lg">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl transform hover:scale-[1.02] transition-transform duration-500">
                    <img 
                      src="/032-6.png" 
                      alt="Contact Tawssil" 
                      className="w-full h-auto object-cover"
                      style={{ maxHeight: '400px' }}
                    />
                    {/* Overlay subtil pour mieux intégrer l'image */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                  {/* Effet de bordure subtil */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-[#FF6B35] to-[#246475] rounded-2xl opacity-30 blur-sm -z-10" />
                  
                  {/* Badge sur l'image */}
                  <div className="absolute -bottom-3 -right-3 bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white px-4 py-2 rounded-xl shadow-lg font-bold text-sm flex items-center gap-2">
                    <Star className="w-4 h-4 fill-current" />
                    Tawssil
                  </div>
                </div>
              </motion.div>

              {/* Titre et texte à DROITE */}
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="lg:w-1/2 text-center lg:text-left order-2 lg:order-2"
              >
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 text-white">
                  Contactez-<span className="text-[#FF6B35]">nous</span>
                </h1>
                <p className="text-lg sm:text-xl lg:text-2xl text-white/90 mb-8">
                  Nous vous accompagnons à chaque étape en restant disponibles pour
                  répondre à toutes vos questions.
                </p>
                
                {/* Points clés */}
                <div className="space-y-4 mb-8">
                  {[
                    "✓ Très réactif aux messages, mails et appels",
                    "✓ Support technique 24/7",
                    "✓ Solutions sur mesure",
                    "✓ Devis gratuit"
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="flex items-center gap-3 text-white/80"
                    >
                      <div className="w-6 h-6 bg-[#FF6B35] rounded-full flex items-center justify-center">
                        <Check className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-lg">{item}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Bouton CTA */}
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 }}
                  onClick={onBackToHome}
                  className="bg-gradient-to-r from-[#FF6B35] to-[#FF8C5A] text-white px-8 py-4 rounded-xl font-semibold hover:scale-105 transition-all duration-300 flex items-center justify-center lg:justify-start gap-3 shadow-xl"
                >
                  <Phone className="w-5 h-5" />
                  Discuter avec un expert
                </motion.button>
              </motion.div>
            </div>

            {/* Indicateur de défilement */}
            <motion.div 
              className="mt-12 text-center"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8, duration: 0.5 }}
            >
              <div className="flex flex-col items-center">
                <span className="text-white/70 text-sm mb-2">Découvrez nos services</span>
                <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
                  <motion.div 
                    className="w-1 h-3 bg-white rounded-full mt-2"
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        </section>

        {/* STATISTIQUES - Flexbox */}
        <section className="py-12 lg:py-16 bg-white">
          <div className="w-4/5 mx-auto">
            <div className="flex justify-between items-stretch gap-4 lg:gap-8">
              {stats.map((stat, i) => (
                <motion.div 
                  key={i}
                  whileHover={{ scale: 1.08 }}
                  className="flex-1 bg-gradient-to-br from-slate-50 to-white rounded-2xl p-4 lg:p-6 text-center border border-slate-200 hover:border-[#246475] transition-all duration-300 hover:shadow-lg"
                >
                  <div className="w-12 h-12 lg:w-14 lg:h-14 bg-gradient-to-br from-[#65787e] to-[#1a4a5a] rounded-2xl flex items-center justify-center mb-3 lg:mb-4 mx-auto">
                    <stat.icon className="w-6 h-6 lg:w-7 lg:h-7 text-white" />
                  </div>
                  <div className="text-2xl lg:text-3xl font-bold text-slate-900 mb-1 lg:mb-2">
                    {stat.number}
                  </div>
                  <div className="text-slate-600 text-sm lg:text-base font-medium">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION PRINCIPALE : CARTE À GAUCHE + FORMULAIRE À DROITE */}
        <section className="py-12 lg:py-20 bg-slate-100">
          <div className="w-4/5 mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
              
              {/* CARTE GOOGLE MAPS - À GAUCHE (1 colonne) */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-6"
              >
                {/* Carte principale avec animations */}
                <motion.div 
                  whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.25)" }}
                  className="bg-white rounded-3xl overflow-hidden shadow-2xl border-2 border-slate-200 h-[400px] lg:h-[450px] relative group"
                >
                  {/* Overlay de chargement animé */}
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-br from-[#246475]/10 to-[#f44d0b]/5 z-10"
                    animate={{ opacity: [0.3, 0.1, 0.3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  />
                  
                  <iframe
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3267.7265482556!2d6.6110677!3d36.3736667!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12f1a4d5d5d5d5d5%3A0x12f1a4d5d5d5d5d5!2sHawa%20Ain%20Naadja%20Kadima%2C%20Constantine!5e0!3m2!1sfr!2sdz!4v1234567890"
                    width="100%"
                    height="100%"
                    style={{ border: 0 }}
                    allowFullScreen={true}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="relative z-0"
                    title="Localisation Tawssil"
                  />
                  
                  {/* Bouton Google Maps animé */}
                  <motion.div 
                    className="absolute top-4 right-4 z-20"
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  >
                    <motion.a
                      href="https://maps.app.goo.gl/wCWWCShmCpmAYRaKA"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      whileTap={{ scale: 0.95 }}
                      className="inline-flex items-center gap-2 bg-white text-slate-900 px-4 py-3 rounded-xl shadow-2xl font-semibold hover:shadow-3xl transition-all border-2 border-white backdrop-blur-sm"
                    >
                      <Navigation className="w-5 h-5 text-[#f44d0b]" />
                      <span>Ouvrir Maps</span>
                      <ExternalLink className="w-4 h-4" />
                    </motion.a>
                  </motion.div>
                  
                  {/* Pin animé */}
                  <motion.div 
                    className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
                    animate={{ 
                      y: [0, -10, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut"
                    }}
                  >
                    <div className="relative">
                      <div className="w-12 h-12 bg-gradient-to-br from-[#f44d0b] to-[#e3440a] rounded-full flex items-center justify-center shadow-2xl">
                        <MapPin className="w-7 h-7 text-white" />
                      </div>
                      <motion.div 
                        className="absolute inset-0 bg-[#f44d0b] rounded-full -z-10"
                        animate={{ 
                          scale: [1, 1.5, 1.5, 1],
                          opacity: [0.3, 0.1, 0, 0]
                        }}
                        transition={{ 
                          duration: 3,
                          repeat: Infinity,
                          times: [0, 0.3, 0.6, 1]
                        }}
                      />
                    </div>
                  </motion.div>
                </motion.div>

                {/* Infos adresse sous la carte */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="bg-gradient-to-br from-[#246475] to-[#1a4a5a] rounded-3xl p-6 text-white shadow-xl"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                      <MapPin className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-lg mb-2">Notre siège</h4>
                      <p className="text-white/90 text-sm mb-3">
                         Abomey-Calavi ,<br />
                         Derrière le CEG Godomey
                      </p>
                      <motion.a
                        href="https://maps.app.goo.gl/wCWWCShmCpmAYRaKA"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ x: 5 }}
                        className="inline-flex items-center gap-2 text-white/90 hover:text-white font-medium text-sm transition-colors"
                      >
                        <Navigation className="w-4 h-4" />
                        Itinéraire détaillé
                        <ArrowRight className="w-3 h-3" />
                      </motion.a>
                    </div>
                  </div>
                </motion.div>

                {/* Horaires d'ouverture */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="bg-white rounded-3xl p-6 shadow-xl border border-slate-200"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#f44d0b] to-[#e3440a] rounded-2xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg mb-2">Horaires</h4>
                      <div className="space-y-1 text-slate-600 text-sm">
                        <p><span className="font-semibold">Lun - Ven:</span> 8h00 - 18h00</p>
                        <p><span className="font-semibold">Samedi:</span> 9h00 - 14h00</p>
                        <p><span className="font-semibold">Dimanche:</span> Fermé</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              {/* FORMULAIRE ÉLÉGANT & COMPACT - À DROITE (2 colonnes) */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2 bg-amber-50 rounded-3xl p-8 lg:p-10 shadow-xl border border-slate-100 relative"
              >
                <div className="text-center mb-8">
                  <h3 className="text-2xl lg:text-3xl font-bold text-slate-900">Contactez-nous</h3>
                  <p className="text-slate-600 mt-2 text-sm">Cliquez sur un champ pour le remplir ou le modifier</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  {fields.map((field) => (
                    <div key={field.key} className="relative">
                      <motion.button
                        type="button"
                        whileHover={{ scale: 1.015, y: -2 }}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => openFieldEditor(field.key, formData[field.key as keyof typeof formData])}
                        className={`w-full text-left px-5 py-4 rounded-2xl border-2 transition-all duration-300 group
                          ${formData[field.key as keyof typeof formData]
                            ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                            : 'border-slate-200 bg-white hover:border-[#f44d0b] hover:bg-orange-50'
                          }`}
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <span className="text-xl">{field.icon}</span>
                            <div>
                              <p className="text-xs text-slate-500 font-medium">{field.label}</p>
                              <p className={`mt-1 text-base font-medium ${formData[field.key as keyof typeof formData] ? 'text-slate-900' : 'text-slate-400'}`}>
                                {formData[field.key as keyof typeof formData] || field.placeholder}
                              </p>
                            </div>
                          </div>
                          {formData[field.key as keyof typeof formData] ? (
                            <Edit3 className="w-4 h-4 text-emerald-600 opacity-0 group-hover:opacity-100 transition" />
                          ) : (
                            <div className="w-5 h-5 rounded-full border-2 border-dashed border-slate-300 group-hover:border-[#f44d0b]" />
                          )}
                        </div>
                      </motion.button>
                    </div>
                  ))}

                  {/* SUJET - Menu déroulant */}
                  <div className="relative">
                    <motion.button
                      type="button"
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                      className={`w-full px-5 py-4 rounded-2xl border-2 transition-all flex items-center justify-between
                        ${formData.subject
                          ? 'border-emerald-500 bg-emerald-50 shadow-sm'
                          : 'border-slate-200 bg-white hover:border-[#f44d0b]'
                        }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">📋</span>
                        <span className={formData.subject ? "text-slate-900 font-medium" : "text-slate-400"}>
                          {formData.subject || "Sélectionnez un sujet"}
                        </span>
                      </div>
                      <ChevronDown className={`w-5 h-5 text-[#f44d0b] transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
                    </motion.button>

                    <AnimatePresence>
                      {isDropdownOpen && (
                        <motion.ul
                          initial={{ opacity: 0, y: -8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          className="absolute z-30 w-full mt-2 bg-white border-2 border-slate-200 rounded-2xl shadow-xl overflow-hidden"
                        >
                          {subjects.map((s) => (
                            <motion.li
                              key={s}
                              whileHover={{ backgroundColor: "#f44d0b", color: "white" }}
                              onClick={() => {
                                setFormData(prev => ({ ...prev, subject: s }));
                                setIsDropdownOpen(false);
                              }}
                              className="px-5 py-3 cursor-pointer text-sm font-medium hover:pl-6 transition-all"
                            >
                              {s}
                            </motion.li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* BOUTON ENVOI */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={isLoading || !formData.name || !formData.email || !formData.message}
                    className="w-full bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white py-4 rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl disabled:opacity-60 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                        <span>Envoi en cours...</span>
                      </>
                    ) : (
                      <>
                        <span>Envoyer le message</span>
                        <Send className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </section>

        {/* POPUP D'ÉDITION POUR LES CHAMPS DU FORMULAIRE */}
        <AnimatePresence>
          {activeField && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              onClick={handleCancelEdit}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0, y: 50 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.8, opacity: 0, y: 50 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl"
                onClick={e => e.stopPropagation()}
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-[#f44d0b] to-[#e3440a] rounded-2xl flex items-center justify-center">
                      <Edit3 className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-slate-900">
                        {fields.find(f => f.key === activeField)?.label}
                      </h3>
                      <p className="text-slate-500 text-sm">
                        Modifiez votre réponse
                      </p>
                    </div>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={handleCancelEdit}
                    className="p-2 hover:bg-slate-100 rounded-xl transition-colors"
                  >
                    <X className="w-5 h-5 text-slate-500" />
                  </motion.button>
                </div>

                {fields.find(f => f.key === activeField)?.isTextarea ? (
                  <div className="space-y-4">
                    <textarea
                      value={tempValue}
                      onChange={e => setTempValue(e.target.value)}
                      rows={6}
                      className="w-full px-4 py-3 border-2 border-slate-200 rounded-xl focus:border-[#f44d0b] focus:outline-none resize-none transition-colors"
                      placeholder="Tapez votre message ici..."
                      autoFocus
                    />
                    <div className="flex items-center gap-2 text-slate-500 text-sm">
                      <span className="flex-1">Appuyez sur Entrée pour valider</span>
                      <span className="px-2 py-1 bg-slate-100 rounded text-xs">
                        Shift + Entrée pour aller à la ligne
                      </span>
                    </div>
                  </div>
                ) : (
                  <input
                    type={fields.find(f => f.key === activeField)?.type || 'text'}
                    value={tempValue}
                    onChange={e => setTempValue(e.target.value)}
                    className="w-full mt-4 px-4 py-4 border-2 border-slate-200 rounded-xl focus:border-[#f44d0b] focus:outline-none text-lg transition-colors"
                    placeholder={fields.find(f => f.key === activeField)?.placeholder}
                    autoFocus
                    onKeyDown={e => {
                      if (e.key === 'Enter' && !e.shiftKey) {
                        e.preventDefault();
                        handleValidateField();
                      }
                    }}
                  />
                )}

                <div className="flex gap-3 mt-8">
                  <motion.button
                    whileHover={{ scale: 1.05, boxShadow: "0 10px 25px -5px rgba(244, 77, 11, 0.3)" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleValidateField}
                    disabled={!tempValue.trim()}
                    className="flex-1 bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Check className="w-5 h-5" />
                    Valider
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: "#f1f5f9" }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleCancelEdit}
                    className="flex-1 bg-slate-100 text-slate-700 py-3 rounded-xl font-bold border-2 border-transparent hover:border-slate-200"
                  >
                    Annuler
                  </motion.button>
                </div>

                {/* Indicateur de progression pour le message */}
                {activeField === 'message' && (
                  <div className="mt-4">
                    <div className="flex justify-between text-sm text-slate-500 mb-1">
                      <span>Longueur du message</span>
                      <span>{tempValue.length}/500</span>
                    </div>
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-[#f44d0b] to-[#e3440a]"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min((tempValue.length / 500) * 100, 100)}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* SECTION CONTACT INFOS */}
        <section className="py-12 lg:py-20 bg-white">
          <div className="w-4/5 mx-auto">
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center mb-12"
            >
              <h2 className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4">
                Autres moyens de <span className="text-[#f44d0b]">contact</span>
              </h2>
              <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                Plusieurs canaux à votre disposition pour nous joindre rapidement
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
              {contactInfo.map((info, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ 
                    y: -10,
                    scale: 1.03,
                    boxShadow: "0 20px 40px -15px rgba(0, 0, 0, 0.1)"
                  }}
                  className="bg-gradient-to-br from-slate-50 to-white rounded-3xl p-8 border border-slate-200 hover:border-[#246475]/30 transition-all duration-500 relative group overflow-hidden"
                >
                  <div className="flex flex-col items-center text-center relative z-10">
                    <motion.div 
                      whileHover={{ rotate: 360 }}
                      transition={{ duration: 0.6 }}
                      className="w-20 h-20 rounded-2xl flex items-center justify-center mb-6 shadow-lg"
                      style={{ backgroundColor: info.color }}
                    >
                      <info.icon className="w-10 h-10 text-white" />
                    </motion.div>
                    
                    <h3 className="font-bold text-xl text-slate-900 mb-3">
                      {info.title}
                    </h3>
                    
                    <p className="text-slate-800 font-semibold text-lg mb-2">
                      {info.content}
                    </p>
                    
                    <p className="text-slate-600 text-sm">
                      {info.description}
                    </p>
                    
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="mt-6 px-6 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold hover:bg-[#246475] hover:text-white transition-all duration-300 flex items-center gap-2"
                      onClick={() => {
                        if (info.title.includes("Téléphone")) {
                          window.location.href = `tel:${info.content}`;
                        } else if (info.title.includes("Email")) {
                          window.location.href = `mailto:${info.content}`;
                        }
                      }}
                    >
                      {info.title.includes("Téléphone") ? (
                        <>
                          <Phone className="w-4 h-4" />
                          Appeler maintenant
                        </>
                      ) : info.title.includes("Email") ? (
                        <>
                          <Mail className="w-4 h-4" />
                          Envoyer un email
                        </>
                      ) : (
                        <>
                          <MapPin className="w-4 h-4" />
                          Voir sur la carte
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA FINAL */}
        <section className="py-16 lg:py-24 bg-white">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
            className="w-4/5 mx-auto px-4 text-center"
          >
            <motion.div
              className="relative bg-gradient-to-br from-slate-50 to-blue-50 rounded-3xl p-8 lg:p-12 border border-slate-200 shadow-lg overflow-hidden"
              whileHover={{ 
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.1)",
                borderColor: "rgba(244, 77, 11, 0.15)"
              }}
              transition={{ duration: 0.5 }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-[#f44d0b]/3 to-transparent opacity-0"
                animate={{ opacity: [0, 0.4, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />

              <motion.h2 
                className="text-3xl lg:text-4xl font-bold text-slate-900 mb-4 lg:mb-6 relative"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
              >
                Prêt à simplifier votre logistique ?
              </motion.h2>

              <motion.p 
                className="text-lg lg:text-xl text-slate-600 mb-6 lg:mb-8 max-w-2xl mx-auto leading-relaxed"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                Contactez-nous dès aujourd'hui pour une solution sur mesure adaptée à vos besoins
              </motion.p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <motion.button 
                  whileHover={{ scale: 1.06 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onBackToHome}
                  className="relative bg-gradient-to-r from-[#f44d0b] to-[#e3440a] text-white px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-semibold shadow-xl transition-all duration-300 flex items-center justify-center space-x-2 overflow-hidden group"
                >
                  <span className="relative z-10">Demander un devis gratuit</span>
                  <motion.div
                    initial={{ x: -10, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6, duration: 0.6 }}
                  >
                    <ArrowRight className="w-5 h-5" />
                  </motion.div>
                  
                  <motion.div 
                    className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.7 }}
                  />
                </motion.button>

                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(36, 100, 117, 0.05)" }}
                  whileTap={{ scale: 0.98 }}
                  onClick={onBackToHome}
                  className="border-2 border-slate-300 text-slate-700 px-6 lg:px-8 py-3 lg:py-4 rounded-xl font-semibold transition-all duration-300 hover:border-[#246475] hover:text-[#246475]"
                >
                  Voir nos services
                </motion.button>
              </div>

              <motion.div 
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#f44d0b]/30 to-transparent rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: 128 }}
                transition={{ delay: 0.8, duration: 1.2, ease: "easeOut" }}
              />
            </motion.div>
          </motion.div>
        </section>
      </div>
    </>
  );
}