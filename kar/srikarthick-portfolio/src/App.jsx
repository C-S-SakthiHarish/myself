import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Projects from './components/Projects'
import WhyChooseMe from './components/WhyChooseMe'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <>
      {/* MCU-style cinematic intro overlay */}
      <motion.div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'linear-gradient(135deg, #0c0014, #1a0a2e, #0c0014)',
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none'
        }}
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.8, delay: 1.8 }}
      >
        <motion.span
          style={{ 
            fontSize: '3.5rem', 
            fontWeight: 700, 
            color: '#e23636',
            fontFamily: "'Dancing Script', cursive",
            textShadow: '0 0 40px rgba(226, 54, 54, 0.6), 0 0 80px rgba(226, 54, 54, 0.3)'
          }}
          initial={{ scale: 0, opacity: 0, rotate: -10 }}
          animate={{ 
            scale: [0, 1.2, 1], 
            opacity: [0, 1, 1, 0], 
            rotate: [-10, 2, 0],
            textShadow: [
              '0 0 10px rgba(226, 54, 54, 0.3)',
              '0 0 60px rgba(226, 54, 54, 0.8), 0 0 120px rgba(245, 197, 24, 0.4)',
              '0 0 40px rgba(226, 54, 54, 0.6), 0 0 80px rgba(226, 54, 54, 0.3)',
              '0 0 10px rgba(226, 54, 54, 0.2)'
            ]
          }}
          transition={{ duration: 2, times: [0, 0.4, 0.7, 1], ease: "easeOut" }}
        >
          Srikarthick
        </motion.span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 2 }}
      >
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Pricing />
        <Projects />
        <WhyChooseMe />
        <Contact />
        <Footer />
        <WhatsAppButton />
      </motion.div>
    </>
  )
}

export default App
