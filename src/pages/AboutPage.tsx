import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Sparkles, Target, Shield, TrendingUp, Heart } from 'lucide-react'

export default function AboutPage() {
  const values = [
    {
      icon: Sparkles,
      title: 'Innovation',
      description: 'Nous repoussons les limites de la technologie pour créer des solutions révolutionnaires.'
    },
    {
      icon: Target,
      title: 'Excellence',
      description: 'Chaque projet est exécuté avec précision et attention aux détails.'
    },
    {
      icon: Shield,
      title: 'Fiabilité',
      description: 'Sécurité et stabilité sont au cœur de nos solutions.'
    },
    {
      icon: Heart,
      title: 'Passion',
      description: 'Nous aimons ce que nous faisons et ça se voit dans nos résultats.'
    }
  ]

  const team = [
    {
      role: 'CTO & Fondateur',
      expertise: 'Architecture Cloud, IoT',
      stats: '15+ ans d\'expérience'
    },
    {
      role: 'Lead Developer',
      expertise: 'Full-Stack, AI/ML',
      stats: '150+ projets'
    },
    {
      role: 'Design Lead',
      expertise: 'UX/UI, Branding',
      stats: '50+ récompenses'
    },
    {
      role: 'Product Manager',
      expertise: 'Stratégie, Growth',
      stats: '30+ startups lancées'
    }
  ]

  return (
    <div className="min-h-screen w-full bg-white dark:bg-black transition-colors duration-500 pt-24 pb-12">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="w-4/5 mx-auto mb-20"
      >
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          {/* Left - Title and Description */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h1 className="text-6xl md:text-7xl font-black text-transparent bg-gradient-to-r from-gray-900 to-gray-700 dark:from-white dark:to-gray-300 bg-clip-text">
              À Propos de VIBECRO
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Nous sommes une agence digitale innovante qui transforme vos idées en solutions numériques de pointe.
            </p>
          </motion.div>

          {/* Right - Growth Card */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#e38f00] to-[#d48500] rounded-3xl blur-3xl opacity-30"></div>
            <div className="relative bg-gradient-to-br from-[#e38f00] to-[#d48500] rounded-3xl p-12 text-white">
              <TrendingUp className="w-16 h-16 mb-6" />
              <h3 className="text-3xl font-black mb-4">Croissance Constante</h3>
              <p className="text-white/90">Depuis notre création, nous croissons de 40% chaque année grâce à la qualité de nos services.</p>
            </div>
          </motion.div>
        </div>

        {/* Story Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6 mb-20"
        >
          <h2 className="text-4xl font-black text-gray-900 dark:text-white">Notre Histoire</h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Fondée en 2018, VIBECRO a commencé comme une petite équipe de passionnés par la technologie. Aujourd'hui, nous sommes une agence reconnue pour notre expertise en IoT, IA, et développement web.
          </p>
          <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
            Notre mission est simple : créer des solutions digitales qui font la différence. Que ce soit pour une startup ou une grande entreprise, nous apportons innovation, fiabilité et excellence.
          </p>
          <div className="flex items-center gap-4 pt-6">
            <div className="flex-1">
              <p className="text-4xl font-black text-transparent bg-gradient-to-r from-[#e38f00] to-[#d48500] bg-clip-text">150+</p>
              <p className="text-gray-600 dark:text-gray-400">Projets Réussis</p>
            </div>
            <div className="flex-1">
              <p className="text-4xl font-black text-transparent bg-gradient-to-r from-[#e38f00] to-[#d48500] bg-clip-text">30+</p>
              <p className="text-gray-600 dark:text-gray-400">Experts Talentueux</p>
            </div>
            <div className="flex-1">
              <p className="text-4xl font-black text-transparent bg-gradient-to-r from-[#e38f00] to-[#d48500] bg-clip-text">98%</p>
              <p className="text-gray-600 dark:text-gray-400">Satisfaction</p>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Values Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="bg-gray-50 dark:bg-black/50 py-20 mb-20"
      >
        <div className="w-4/5 mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl font-black text-center text-gray-900 dark:text-white mb-16"
          >
            Nos Valeurs
          </motion.h2>
          
          <div className="grid md:grid-cols-4 gap-8">
            {values.map((value, i) => {
              const Icon = value.icon
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white dark:bg-black/30 backdrop-blur rounded-2xl p-8 border border-gray-200 dark:border-white/10 hover:shadow-xl dark:hover:shadow-white/10 transition-all"
                >
                  <Icon className="w-12 h-12 text-[#e38f00] mb-4" />
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">{value.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </motion.div>

      {/* Team Section */}
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="w-4/5 mx-auto mb-20"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-5xl font-black text-center text-gray-900 dark:text-white mb-16"
        >
          Notre Équipe
        </motion.h2>
        
        <div className="grid md:grid-cols-4 gap-8">
          {team.map((member, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-br from-[#e38f00] to-[#d48500] flex items-center justify-center text-white font-bold text-3xl">
                {i + 1}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{member.role}</h3>
              <p className="text-sm text-[#e38f00] font-semibold mb-3">{member.expertise}</p>
              <p className="text-gray-600 dark:text-gray-400">{member.stats}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA Section */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="bg-gradient-to-r from-[#e38f00] to-[#d48500] rounded-3xl p-12 w-4/5 mx-auto mb-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="text-4xl font-black text-white mb-6">Prêt à collaborer?</h2>
          <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
            Découvrez comment VIBECRO peut transformer votre vision en réalité.
          </p>
          <Link
            to="/contact?type=quote"
            className="inline-block bg-white text-[#e38f00] font-bold py-4 px-10 rounded-xl hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <span className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Démarrer Votre Projet
            </span>
          </Link>
        </motion.div>
      </motion.div>
    </div>
  )
}
