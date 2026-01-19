import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from '@/components/providers/ThemeWrapper'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import HomePage from '@/pages/HomePage'
import AboutPage from '@/pages/AboutPage'
import ContactPage from '@/pages/ContactPage'
import ServicesPage from '@/pages/ServicesPage'
import IoTTrackingPage from '@/pages/IoTTrackingPage'
import RHIASolutionsPage from '@/pages/RHIASolutionsPage'
import DeveloppementWebPage from '@/pages/DeveloppementWebPage'
import ClientelePlusPage from '@/pages/ClientelePlusPage'
import ConciergerieTouristiquePage from '@/pages/ConciergerieTouristiquePage'
import PortfolioPage from '@/pages/PortfolioPage'
import PrivacyPage from '@/pages/legal/PrivacyPage'
import TermsPage from '@/pages/legal/TermsPage'
import CookiesPage from '@/pages/legal/CookiesPage'
import './App.css'

function App() {
  return (
    <Router>
      <ThemeProvider>
        <div className="flex flex-col min-h-screen">
          <Header />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/services/iot-tracking" element={<IoTTrackingPage />} />
              <Route path="/services/rh-ia-solutions" element={<RHIASolutionsPage />} />
              <Route path="/services/developpement-web" element={<DeveloppementWebPage />} />
              <Route path="/services/clientele-plus" element={<ClientelePlusPage />} />
              <Route path="/services/conciergerie-touristique" element={<ConciergerieTouristiquePage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/legal/privacy" element={<PrivacyPage />} />
              <Route path="/legal/terms" element={<TermsPage />} />
              <Route path="/legal/cookies" element={<CookiesPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </ThemeProvider>
    </Router>
  )
}

export default App
