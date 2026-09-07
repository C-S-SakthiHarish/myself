import { motion } from 'framer-motion'
import { FaInstagram, FaLinkedin, FaFacebook, FaArrowRight, FaBolt, FaChartLine, FaHashtag, FaBullhorn, FaRocket, FaFire } from 'react-icons/fa'
import './Hero.css'

const Hero = () => {
  const floatingIcons = [
    { icon: <FaChartLine />, top: '15%', left: '5%', delay: 0, color: '#1e90ff' },
    { icon: <FaHashtag />, top: '25%', right: '8%', delay: 1, color: '#ffd700' },
    { icon: <FaBullhorn />, bottom: '30%', left: '8%', delay: 2, color: '#9b30ff' },
    { icon: <FaRocket />, bottom: '20%', right: '5%', delay: 0.5, color: '#00e676' },
    { icon: <FaBolt />, top: '60%', left: '3%', delay: 1.5, color: '#ff8c00' },
    { icon: <FaFire />, top: '40%', right: '3%', delay: 2.5, color: '#dc143c' },
  ]

  // Infinity stone colors for particles
  const stoneColors = ['#dc143c', '#ff8c00', '#ffd700', '#00e676', '#1e90ff', '#9b30ff']

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.5 + i * 0.04, duration: 0.5, ease: "easeOut" }
    })
  }

  const titleText = "I Turn Brands Into"

  return (
    <section id="home" className="hero">
      <div className="hero-bg">
        {/* Marvel energy particles - more particles with infinity stone colors */}
        <div className="hero-particles">
          {[...Array(40)].map((_, i) => (
            <span key={i} className="particle" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              background: stoneColors[i % 6]
            }}></span>
          ))}
        </div>

        {/* Energy streaks */}
        <div className="energy-streaks">
          {[...Array(5)].map((_, i) => (
            <motion.div
              key={i}
              className="energy-streak"
              style={{ top: `${20 + i * 15}%` }}
              animate={{ x: ['-100%', '200%'], opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 3 + i * 0.5, delay: i * 1.5, ease: "linear" }}
            />
          ))}
        </div>

        {/* Digital marketing floating icons */}
        {floatingIcons.map((item, i) => (
          <motion.div
            key={i}
            className="floating-icon"
            style={{ top: item.top, left: item.left, right: item.right, bottom: item.bottom, color: item.color }}
            animate={{ 
              y: [0, -20, 0], 
              rotate: [0, 10, -10, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{ repeat: Infinity, duration: 4 + i * 0.3, delay: item.delay, ease: "easeInOut" }}
          >
            {item.icon}
          </motion.div>
        ))}

        {/* Infinity stone-like orbs */}
        <div className="orb orb-red"></div>
        <div className="orb orb-gold"></div>
        <div className="orb orb-cyan"></div>
      </div>

      <div className="container hero-container">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div 
            className="hero-badge"
            initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 12 }}
          >
            <FaBolt className="badge-icon" />
            <span>Digital Marketing Superhero</span>
          </motion.div>

          <h1 className="hero-title">
            {titleText.split('').map((char, i) => (
              <motion.span
                key={i}
                custom={i}
                variants={letterVariants}
                initial="hidden"
                animate="visible"
                style={{ display: 'inline-block' }}
              >
                {char === ' ' ? '\u00A0' : char}
              </motion.span>
            ))}
            <motion.span 
              className="hero-title-highlight"
              initial={{ opacity: 0, scale: 0.8, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8, type: "spring", stiffness: 100 }}
            >
              {' '}Digital Legends
            </motion.span>
          </h1>

          <motion.p 
            className="hero-description"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5, duration: 0.6 }}
          >
            Like every Marvel hero has a universe — I build yours in the digital world. 
            Social media marketing, AI-powered content, and creative strategies that make 
            your brand the main character of its own success story.
          </motion.p>

          <motion.div 
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.7, duration: 0.6 }}
          >
            <motion.a 
              href="#contact" 
              className="btn btn-primary"
              whileHover={{ scale: 1.08, boxShadow: "0 10px 40px rgba(226, 54, 54, 0.6)" }}
              whileTap={{ scale: 0.92 }}
            >
              Start Your Journey <FaArrowRight />
            </motion.a>
            <motion.a 
              href="#projects" 
              className="btn btn-outline"
              whileHover={{ scale: 1.08, borderColor: "#f5c518" }}
              whileTap={{ scale: 0.92 }}
            >
              View Missions
            </motion.a>
          </motion.div>

          <motion.div 
            className="hero-stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.9, duration: 0.6 }}
          >
            {[
              { value: '3+', label: 'Missions Done' },
              { value: '5+', label: 'Brands Powered' },
              { value: '100%', label: 'Power Level' }
            ].map((stat, i) => (
              <motion.div 
                key={i} 
                className="hero-stat"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2.1 + i * 0.2, type: "spring", stiffness: 200 }}
              >
                <motion.span 
                  className="stat-value"
                  animate={{ textShadow: ["0 0 10px rgba(245, 197, 24, 0.3)", "0 0 20px rgba(245, 197, 24, 0.6)", "0 0 10px rgba(245, 197, 24, 0.3)"] }}
                  transition={{ repeat: Infinity, duration: 2, delay: i * 0.3 }}
                >
                  {stat.value}
                </motion.span>
                <span className="stat-label">{stat.label}</span>
              </motion.div>
            ))}
          </motion.div>

          <motion.div 
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 0.5 }}
          >
            <div className="social-icons">
              {[
                { href: "https://www.instagram.com/sri_karthick_0_0_6", icon: <FaInstagram />, label: "Instagram" },
                { href: "https://www.linkedin.com/in/sri-karthick-c-s", icon: <FaLinkedin />, label: "LinkedIn" },
                { href: "https://www.facebook.com/profile.php?id=61582409625555", icon: <FaFacebook />, label: "Facebook" }
              ].map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={social.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.6 + i * 0.15 }}
                  whileHover={{ scale: 1.2, rotate: 5 }}
                  whileTap={{ scale: 0.9 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        <motion.div 
          className="hero-image-wrapper"
          initial={{ opacity: 0, scale: 0.5, rotate: -10 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ delay: 0.3, duration: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.div 
            className="hero-image-container"
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          >
            <img src="/image_1.jpg" alt="Srikarthick - Digital Marketing Superhero" className="hero-image" />
            <div className="hero-image-ring ring-1"></div>
            <div className="hero-image-ring ring-2"></div>
            <div className="hero-image-ring ring-3"></div>
          </motion.div>
          <motion.div 
            className="hero-floating-badge badge-top"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0, y: [0, -8, 0] }}
            transition={{ opacity: { delay: 1.5 }, x: { delay: 1.5 }, y: { repeat: Infinity, duration: 3, ease: "easeInOut" } }}
          >
            <span className="hf-icon">📈</span>
            <span className="hf-text">Growth Expert</span>
          </motion.div>
          <motion.div 
            className="hero-floating-badge badge-bottom"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0, y: [0, -10, 0] }}
            transition={{ opacity: { delay: 1.8 }, x: { delay: 1.8 }, y: { repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 1.2 } }}
          >
            <span className="hf-icon">⚡</span>
            <span className="hf-text">AI Powered</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
