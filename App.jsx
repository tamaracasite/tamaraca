import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Menu, X, Mail, Phone, MapPin, Facebook, Instagram } from 'lucide-react'
import './App.css'
import tamaracaGroup from './assets/tamaraca-group.webp'
import homeBackground from './assets/home-background.png'
import { translations } from './translations'

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('accueil')
  const [language, setLanguage] = useState('fr')

  const t = translations[language]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setActiveSection(sectionId)
      setIsMenuOpen(false)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['accueil', 'histoire', 'cours', 'contact']
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const offsetTop = element.offsetTop
          const offsetBottom = offsetTop + element.offsetHeight

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const FlagButton = ({ lang, emoji, label }) => (
    <button
      onClick={() => setLanguage(lang)}
      className={`text-2xl hover:scale-110 transition-transform ${
        language === lang ? 'ring-2 ring-red-500 rounded-full' : ''
      }`}
      aria-label={label}
      title={label}
    >
      {emoji}
    </button>
  )

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-white/10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Desktop Navigation - Left Side */}
            <div className="hidden md:flex items-center gap-8">
              {[
                { id: 'accueil', label: t.nav.home },
                { id: 'histoire', label: t.nav.history },
                { id: 'cours', label: t.nav.courses },
                { id: 'contact', label: t.nav.contact }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'text-red-500'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* Mobile Menu Button - Left Side */}
            <button
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Language Flags - Right Side */}
            <div className="flex items-center gap-3">
              <FlagButton lang="fr" emoji="🇫🇷" label="Français" />
              <FlagButton lang="pt" emoji="🇧🇷" label="Português (BR)" />
              <FlagButton lang="en" emoji="🇬🇧" label="English" />
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 pb-4 space-y-4">
              {[
                { id: 'accueil', label: t.nav.home },
                { id: 'histoire', label: t.nav.history },
                { id: 'cours', label: t.nav.courses },
                { id: 'contact', label: t.nav.contact }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`block w-full text-left text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'text-red-500'
                      : 'text-white/80 hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section 
        id="accueil" 
        className="min-h-screen flex items-center justify-center px-6 pt-20 bg-contain bg-no-repeat bg-center relative"
        style={{ backgroundImage: `url(${homeBackground})` }}
      >
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="container mx-auto text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-white animate-fade-in">
            {t.hero.title}
          </h1>
          <p className="text-lg md:text-xl text-white/90 max-w-3xl mx-auto mb-4 animate-fade-in-up">
            {t.hero.subtitle}
          </p>
          <p className="text-base md:text-lg text-red-500 font-semibold mb-8 animate-fade-in-up">
            {t.hero.schedule}
          </p>

        </div>
      </section>

      {/* About Section */}
      <section id="histoire" className="py-20 px-6 bg-gradient-to-b from-black to-zinc-900">
        <div className="container mx-auto max-w-6xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-white">
            {t.history.title}
          </h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <img
                src={tamaracaGroup}
                alt="Tamaraca Group"
                className="rounded-lg shadow-2xl w-full h-auto"
              />
            </div>
            <div className="space-y-6 text-white/90 leading-relaxed">
              <p>{t.history.intro1}</p>
              <p>{t.history.intro2}</p>
            </div>
          </div>

          <div className="bg-zinc-800/50 rounded-lg p-8 md:p-12 space-y-6 text-white/90 leading-relaxed">
            <p className="text-lg font-semibold text-red-500 mb-6">
              {t.history.subtitle}
            </p>
            
            <div className="space-y-4 pl-6 border-l-4 border-red-500">
              <p><strong>1)</strong> {t.history.axis1}</p>
              <p><strong>2)</strong> {t.history.axis2}</p>
            </div>

            <p className="pt-6">{t.history.paragraph1}</p>
            <p>{t.history.paragraph2}</p>
            <p>{t.history.paragraph3}</p>
            <p>{t.history.paragraph4}</p>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="cours" className="py-20 px-6 bg-zinc-900">
        <div className="container mx-auto max-w-5xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-white">
            {t.courses.title}
          </h2>

          <div className="bg-zinc-800/50 rounded-lg p-8 md:p-12 space-y-8">
            <div className="text-center mb-8">
              <h3 className="text-2xl font-bold text-red-500 mb-4">
                {t.courses.subtitle}
              </h3>
            </div>

            <div className="space-y-6 text-white/90 leading-relaxed">
              <p>{t.courses.paragraph1}</p>
              <p>{t.courses.paragraph2}</p>
            </div>

            <div className="bg-black/30 rounded-lg p-6 mt-8">
              <p className="text-center text-white/80 mb-6">
                <strong>{t.courses.info}</strong>
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center text-red-500">
                <a href="mailto:patakori@hotmail.com" className="hover:text-red-400 transition-colors">
                  patakori@hotmail.com
                </a>
                <span className="hidden sm:inline text-white/40">•</span>
                <a href="tel:0661971533" className="hover:text-red-400 transition-colors">
                  06 61 97 15 33
                </a>
              </div>
            </div>

            <div className="mt-12">
              <h4 className="text-2xl font-bold text-center text-white mb-8">
                {t.courses.pricing}
              </h4>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-black/30 rounded-lg p-6 text-center">
                  <p className="text-white font-semibold mb-2">{t.courses.trial}</p>
                  <p className="text-3xl font-bold text-red-500">{t.courses.trialPrice}</p>
                </div>
                <div className="bg-black/30 rounded-lg p-6 text-center">
                  <p className="text-white font-semibold mb-2">{t.courses.membership}</p>
                  <p className="text-3xl font-bold text-red-500">{t.courses.membershipPrice}</p>
                  <p className="text-sm text-white/60">{t.courses.membershipNote}</p>
                </div>
                <div className="bg-black/30 rounded-lg p-6 text-center">
                  <p className="text-white font-semibold mb-2">{t.courses.single}</p>
                  <p className="text-3xl font-bold text-red-500">{t.courses.singlePrice}</p>
                </div>
                <div className="bg-black/30 rounded-lg p-6 text-center">
                  <p className="text-white font-semibold mb-2">{t.courses.annual}</p>
                  <p className="text-3xl font-bold text-red-500">{t.courses.annualPrice}</p>
                </div>
                <div className="bg-black/30 rounded-lg p-6 text-center sm:col-span-2">
                  <p className="text-white font-semibold mb-2">{t.courses.reduced}</p>
                  <p className="text-3xl font-bold text-red-500">{t.courses.reducedPrice}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6 bg-gradient-to-b from-zinc-900 to-black">
        <div className="container mx-auto max-w-4xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center text-white">
            {t.contact.title}
          </h2>

          <div className="bg-zinc-800/50 rounded-lg p-8 md:p-12">
            <p className="text-center text-xl text-white/90 mb-12">
              {t.contact.intro}
            </p>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-red-500 mt-1 flex-shrink-0" size={24} />
                  <div className="text-white/90">
                    <p className="font-semibold mb-1">{t.contact.address}</p>
                    <p>7 Rue des Petites Écuries</p>
                    <p>Paris, 75010</p>
                    <p>France</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="text-red-500 mt-1 flex-shrink-0" size={24} />
                  <div className="text-white/90">
                    <p className="font-semibold mb-1">{t.contact.email}</p>
                    <a 
                      href="mailto:patakori@hotmail.fr" 
                      className="text-red-500 hover:text-red-400 transition-colors"
                    >
                      patakori@hotmail.fr
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="text-red-500 mt-1 flex-shrink-0" size={24} />
                  <div className="text-white/90">
                    <p className="font-semibold mb-1">{t.contact.phone}</p>
                    <a 
                      href="tel:0661971533" 
                      className="text-red-500 hover:text-red-400 transition-colors"
                    >
                      06 61 97 15 33
                    </a>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="font-semibold text-white mb-4">{t.contact.follow}</p>
                  <div className="flex gap-4">
                    <a 
                      href="https://www.facebook.com/maracatu.tamaraca/" 
                      className="bg-red-500 hover:bg-red-600 p-3 rounded-full transition-colors"
                      aria-label="Facebook"
                    >
                      <Facebook size={24} className="text-white" />
                    </a>
                    <a 
                      href="https://www.instagram.com/tamaracaparis/?hl=en" 
                      className="bg-red-500 hover:bg-red-600 p-3 rounded-full transition-colors"
                      aria-label="Instagram"
                    >
                      <Instagram size={24} className="text-white" />
                    </a>
                  </div>
                </div>

                <div className="bg-black/30 rounded-lg p-6 mt-8">
                  <p className="text-white/80 text-sm leading-relaxed">
                    <strong className="text-red-500">Studio Bleu</strong><br />
                    {t.contact.studioInfo}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black py-8 px-6 border-t border-white/10">
        <div className="container mx-auto text-center text-white/60 text-sm">
          <p>{t.footer.copyright}</p>
        </div>
      </footer>
    </div>
  )
}

export default App

