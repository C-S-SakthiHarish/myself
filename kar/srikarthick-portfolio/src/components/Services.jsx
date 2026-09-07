import { motion } from 'framer-motion'
import { FaShareAlt, FaInstagram, FaPalette, FaVideo, FaCalendarAlt, FaUserCog, FaCut, FaBullhorn } from 'react-icons/fa'
import './Services.css'

const Services = () => {
  const services = [
    { icon: <FaShareAlt />, title: 'Social Media Management', description: 'Complete management of your social media accounts with consistent posting and engagement.' },
    { icon: <FaInstagram />, title: 'Instagram & Facebook Growth', description: 'Strategic growth to increase followers, engagement, and brand visibility.' },
    { icon: <FaPalette />, title: 'Canva Post Design', description: 'Eye-catching, branded post designs that capture attention and drive engagement.' },
    { icon: <FaVideo />, title: 'AI Reels & Video Ads', description: 'AI-powered promotional reels and video ads to boost reach and conversions.' },
    { icon: <FaCalendarAlt />, title: 'Content Calendar', description: 'Strategic content planning with organized calendars for consistent presence.' },
    { icon: <FaUserCog />, title: 'Profile Optimization', description: 'Complete profile makeover with optimized bio, highlights, and branding.' },
    { icon: <FaCut />, title: 'Video Editing', description: 'Professional video editing for reels, stories, and promotional content.' },
    { icon: <FaBullhorn />, title: 'Meta Ads', description: 'Targeted Meta advertising campaigns to reach your ideal audience.' },
  ]

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.2 }
    }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 60, scale: 0.85, rotateX: 15 },
    visible: { 
      opacity: 1, y: 0, scale: 1, rotateX: 0,
      transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  }

  return (
    <section id="services" className="section services">
      {/* Doctor Strange portal background effects */}
      <div className="services-bg">
        <div className="services-particles">
          {[...Array(12)].map((_, i) => (
            <span key={i} className="services-particle" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 6}s`,
              animationDuration: `${5 + Math.random() * 4}s`,
            }}></span>
          ))}
        </div>
        <motion.div 
          className="portal-ring ring-outer"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        />
        <motion.div 
          className="portal-ring ring-inner"
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 15, ease: "linear" }}
        />
        <motion.div 
          className="services-orb orb-1"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        />
        <motion.div 
          className="services-orb orb-2"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1.5 }}
        />
      </div>
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="section-tag"
            initial={{ scale: 0, rotate: -20 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          >
            Arsenal
          </motion.div>
          <motion.div 
            className="marvel-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <h2 className="section-title">My Super Powers</h2>
          <p className="section-subtitle">
            Every hero has their abilities. Here are the powers I bring to grow your brand.
          </p>
        </motion.div>
        <motion.div 
          className="services-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              className="service-card" 
              variants={cardVariants} 
              whileHover={{ 
                y: -12, 
                scale: 1.04, 
                boxShadow: "0 25px 60px rgba(226, 54, 54, 0.15), 0 0 40px rgba(226, 54, 54, 0.08)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.98 }}
            >
              <motion.div 
                className="service-icon"
                whileHover={{ rotate: [0, -15, 15, 0], scale: 1.2 }}
                transition={{ duration: 0.5 }}
              >
                {service.icon}
              </motion.div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Services
