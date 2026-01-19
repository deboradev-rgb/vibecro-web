import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ExternalLink, Sparkles, TrendingUp, ArrowRight } from 'lucide-react'
import { useEffect } from 'react'

export default function PortfolioPage() {
  useEffect(() => {
    const handleMouseMove = () => {
      // Mouse tracking for future animations
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])
  const projects = [
    {
      id: 1,
      title: 'SmartTrack IoT Platform',
      category: 'IoT & Tracking',
      description: 'Plateforme de tracking IoT pour le monitoring logistique en temps réel',
      image: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=600&h=400&fit=crop',
      stats: '500+ appareils connectés',
      technologies: ['React', 'Node.js', 'IoT', 'Real-time'],
      link: '/portfolio/smarttrack'
    },
    {
      id: 2,
      title: 'RecruiteIA - HR Automation',
      category: 'Solutions RH-IA',
      description: 'Solution IA pour optimiser le recrutement et la gestion des talents',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=400&fit=crop',
      stats: '60% réduction temps recrutement',
      technologies: ['Machine Learning', 'React', 'Python', 'NLP'],
      link: '/portfolio/recruiteai'
    },
    {
      id: 3,
      title: 'E-Commerce Platform',
      category: 'Développement Web',
      description: 'Plateforme e-commerce moderne avec paiement intégré et analytics',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab73c3081?w=600&h=400&fit=crop',
      stats: '$2M chiffre affaires',
      technologies: ['Next.js', 'TypeScript', 'Stripe', 'Firebase'],
      link: '/portfolio/ecommerce'
    },
    {
      id: 4,
      title: 'SaaS Dashboard Design',
      category: 'UI/UX Design',
      description: 'Interface utilisateur complète pour une plateforme SaaS d\'analytics',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop',
      stats: '+40% engagement utilisateurs',
      technologies: ['Figma', 'Design System', 'Prototyping'],
      link: '/portfolio/saas-dashboard'
    },
    {
      id: 5,
      title: 'FitTrack Mobile App',
      category: 'Applications Mobile',
      description: 'Application fitness avec coaching IA et suivi des progrès',
      image: 'https://images.unsplash.com/photo-1607734564536-9c100bb642ce?w=600&h=400&fit=crop',
      stats: '100K+ téléchargements',
      technologies: ['React Native', 'Firebase', 'AI', 'Wearables'],
      link: '/portfolio/fittrack'
    },
    {
      id: 6,
      title: 'Cloud Infrastructure Migration',
      category: 'Infrastructure Cloud',
      description: 'Migration complète de l\'infrastructure legacy vers AWS avec zéro downtime',
      image: 'https://images.unsplash.com/photo-1633356122544-f134324331cd?w=600&h=400&fit=crop',
      stats: '99.99% uptime',
      technologies: ['AWS', 'Kubernetes', 'DevOps', 'Terraform'],
      link: '/portfolio/cloud-migration'
    }
  ]

  const testimonials = [
    {
      company: 'TechStartup Inc',
      name: 'Marie Dupont',
      role: 'CEO',
      quote: 'VIBECRO a transformé notre vision en réalité. Leur expertise IoT est incomparable.'
    },
    {
      company: 'Global Logistics',
      name: 'Pierre Martin',
      role: 'CTO',
      quote: 'La solution a réduit nos coûts de 40% et augmenté notre efficacité drastiquement.'
    },
    {
      company: 'Fashion Retail Co',
      name: 'Sophie Leclerc',
      role: 'Product Manager',
      quote: 'Le design et l\'expérience utilisateur dépassent nos attentes. Nos clients adorent.'
    }
  ]

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black transition-colors duration-500 pt-24 pb-12">
      
      {/* Modern Glassmorphism Hero */}
      <motion.section className="relative pt-20 pb-32 overflow-hidden">
        {/* Animated background blobs */}
        <motion.div
          animate={{ 
            x: [0, 100, -100, 0],
            y: [0, -100, 100, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-10 w-72 h-72 bg-[#e38f00]/10 rounded-full blur-3xl dark:bg-[#e38f00]/5"
        />
        <motion.div
          animate={{ 
            x: [0, -100, 100, 0],
            y: [0, 100, -100, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-20 right-10 w-72 h-72 bg-[#d48500]/10 rounded-full blur-3xl dark:bg-[#d48500]/5"
        />

        <div className="w-4/5 mx-auto relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* Left: Animated Grid of Cards */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="relative h-96 lg:h-full min-h-96"
            >
              {/* Animated grid background */}
              <div className="absolute inset-0 grid grid-cols-3 gap-4 opacity-30">
                {[...Array(9)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      borderColor: [
                        'rgba(227, 143, 0, 0.3)',
                        'rgba(227, 143, 0, 0.6)',
                        'rgba(227, 143, 0, 0.3)'
                      ]
                    }}
                    transition={{ duration: 3, delay: i * 0.1, repeat: Infinity }}
                    className="border-2 rounded-2xl bg-gradient-to-br from-[#e38f00]/10 to-[#d48500]/5 dark:from-[#e38f00]/5 dark:to-[#d48500]/5 backdrop-blur-sm"
                  />
                ))}
              </div>

              {/* Featured showcase cards */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="relative w-full h-full"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                >
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{
                        rotate: [0 + i * 120, 360 + i * 120],
                        opacity: [0.8, 1, 0.8]
                      }}
                      transition={{
                        duration: 8,
                        repeat: Infinity,
                        delay: i * 0.3
                      }}
                      className="absolute inset-0"
                      style={{
                        width: 200 + i * 40,
                        height: 200 + i * 40,
                        left: '50%',
                        top: '50%',
                        transform: 'translate(-50%, -50%)'
                      }}
                    >
                      <div className="w-full h-full border-2 border-[#e38f00]/20 dark:border-[#e38f00]/10 rounded-2xl backdrop-blur-sm flex items-center justify-center">
                        {i === 0 && <Sparkles className="w-12 h-12 text-[#e38f00]" />}
                        {i === 1 && <TrendingUp className="w-12 h-12 text-[#d48500]" />}
                        {i === 2 && <ArrowRight className="w-12 h-12 text-[#e38f00]" />}
                      </div>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </motion.div>

            {/* Right: Text Content */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="space-y-8"
            >
              <div>
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="inline-flex items-center space-x-2 bg-white/50 dark:bg-black/30 backdrop-blur-sm rounded-full px-4 py-2 border border-[#e38f00]/20 mb-6"
                >
                  <TrendingUp className="w-5 h-5 text-[#e38f00]" />
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">Cas de Succès</span>
                </motion.div>

                <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-slate-900 dark:text-white leading-tight mb-6">
                  Notre <span className="text-transparent bg-gradient-to-r from-[#e38f00] to-[#d48500] bg-clip-text">Portfolio</span>
                </h1>
              </div>

              <p className="text-xl text-slate-700 dark:text-slate-300 leading-relaxed max-w-lg">
                Découvrez comment nous avons transformé les visions de nos clients en solutions innovantes et performantes qui dépassent les attentes.
              </p>

              <div className="grid grid-cols-2 gap-8 pt-6">
                {[
                  { label: '50+', value: 'Projets réalisés' },
                  { label: '30+', value: 'Clients satisfaits' },
                  { label: '100%', value: 'Succès client' },
                  { label: '5★', value: 'Note moyenne' }
                ].map((stat, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1 }}
                    className="space-y-2"
                  >
                    <p className="text-3xl font-black text-[#e38f00]">{stat.label}</p>
                    <p className="text-sm text-slate-600 dark:text-slate-400 font-medium">{stat.value}</p>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="pt-4"
              >
                <Link
                  to="/contact?type=project"
                  className="inline-flex items-center gap-2 bg-gradient-to-r from-[#e38f00] to-[#d48500] text-white font-bold py-4 px-8 rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all"
                >
                  <span>Voir tous les projets</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Projects Grid */}
      <div className="w-4/5 mx-auto mb-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white dark:bg-black/30 backdrop-blur rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 hover:shadow-2xl dark:hover:shadow-white/10 hover:border-[#e38f00]/50 dark:hover:border-[#e38f00] transition-all duration-500 hover:-translate-y-2"
            >
              {/* Project Image */}
              <div className="relative h-48 overflow-hidden bg-gray-200 dark:bg-gray-800">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                  <span className="text-white font-semibold text-sm bg-[#e38f00] px-3 py-1 rounded-full">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">{project.description}</p>

                <div className="mb-4 pb-4 border-b border-gray-200 dark:border-white/10">
                  <p className="text-sm font-semibold text-[#e38f00] mb-3">
                    <TrendingUp className="w-4 h-4 inline mr-2" />
                    {project.stats}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, j) => (
                      <span
                        key={j}
                        className="text-xs bg-gray-100 dark:bg-black/50 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  to={project.link}
                  className="inline-flex items-center gap-2 text-[#e38f00] font-bold hover:gap-4 transition-all"
                >
                  Voir le projet
                  <ExternalLink className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Stats Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="bg-gray-50 dark:bg-black/50 py-20 mb-20"
      >
        <div className="w-4/5 mx-auto">
          <h2 className="text-5xl font-black text-center text-gray-900 dark:text-white mb-16">
            Nos Réalisations
          </h2>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { stat: '150+', label: 'Projets Réussis' },
              { stat: '98%', label: 'Satisfaction Client' },
              { stat: '30+', label: 'Talents Experts' },
              { stat: '$50M', label: 'Valeur Créée' }
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-5xl font-black text-transparent bg-gradient-to-r from-[#e38f00] to-[#d48500] bg-clip-text mb-3">
                  {item.stat}
                </p>
                <p className="text-gray-700 dark:text-gray-300 font-semibold">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Testimonials */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <h2 className="text-5xl font-black text-center text-gray-900 dark:text-white mb-16">
          Ce que Disent Nos Clients
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white dark:bg-black/30 backdrop-blur rounded-2xl p-8 border border-gray-200 dark:border-white/10"
            >
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-2xl">⭐</span>
                ))}
              </div>
              <p className="text-gray-700 dark:text-gray-300 mb-6 italic">"{testimonial.quote}"</p>
              <div className="border-t border-gray-200 dark:border-white/10 pt-6">
                <p className="font-bold text-gray-900 dark:text-white">{testimonial.name}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{testimonial.role}</p>
                <p className="text-sm text-[#e38f00] font-semibold">{testimonial.company}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#e38f00] to-[#d48500] rounded-3xl p-12 max-w-7xl mx-auto px-4"
      >
        <div className="text-center">
          <h2 className="text-4xl font-black text-white mb-6">Votre Projet Suivant?</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Rejoignez nos clients satisfaits et créons quelque chose d'extraordinaire ensemble.
          </p>
          <Link
            to="/contact?type=quote"
            className="inline-block bg-white text-[#e38f00] font-bold py-4 px-10 rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Démarrer un Projet
            </span>
          </Link>
        </div>
      </motion.div>
    </div>
  )
}
