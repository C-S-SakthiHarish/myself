import { motion } from 'framer-motion'
import { FaMoneyBillWave, FaLightbulb, FaBolt, FaRobot, FaCalendarCheck } from 'react-icons/fa'
import './WhyChooseMe.css'

const WhyChooseMe = () => {
  const reasons = [
    { icon: <FaMoneyBillWave />, title: 'Affordable Pricing', description: 'Quality marketing at prices that fit your budget.' },
    { icon: <FaLightbulb />, title: 'Creative Ideas', description: 'Fresh, innovative content that makes your brand stand out.' },
    { icon: <FaBolt />, title: 'Fast Communication', description: 'Quick response times and clear communication.' },
    { icon: <FaRobot />, title: 'AI-Powered', description: 'Leveraging the latest AI tools for modern content.' },
    { icon: <FaCalendarCheck />, title: 'Consistent Posting', description: 'Regular content delivery to keep your audience growing.' },
  ]

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.12 } }
  }

  const cardVariants = {
    hidden: { opacity: 0, scale: 0.6, rotate: -8, y: 40 },
    visible: { 
      opacity: 1, scale: 1, rotate: 0, y: 0,
      transition: { type: "spring", stiffness: 150, damping: 15 }
    }
  }

  return (
    <section className="section why-choose-me">
      {/* Scarlet Witch chaos magic background */}
      <div className="scarlet-bg">
        <div className="chaos-particles">
          {[...Array(18)].map((_, i) => (
            <span key={i} className="chaos-particle" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
            }}></span>
          ))}
        </div>
        <motion.div 
          className="hex-ring hex-1"
          animate={{ rotate: 360, scale: [1, 1.1, 1] }}
          transition={{ rotate: { repeat: Infinity, duration: 12, ease: "linear" }, scale: { repeat: Infinity, duration: 3 } }}
        />
        <motion.div 
          className="hex-ring hex-2"
          animate={{ rotate: -360, scale: [1, 1.15, 1] }}
          transition={{ rotate: { repeat: Infinity, duration: 16, ease: "linear" }, scale: { repeat: Infinity, duration: 4, delay: 1 } }}
        />
        <motion.div 
          className="scarlet-orb orb-1"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        />
        <motion.div 
          className="scarlet-orb orb-2"
          animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.35, 0.15] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
        />
      </div>
      <div className="container">
        <motion.div 
          className="section-header" 
          initial={{ opacity: 0, y: 30 }} 
          whileInView={{ opacity: 1, y: 0 }} 
          viewport={{ once: true }} 
          transition={{ duration: 0.6 }}
        >
          <motion.div 
            className="section-tag"
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          >
            Strengths
          </motion.div>
          <motion.div 
            className="marvel-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <h2 className="section-title">Why I'm Your Best Ally</h2>
          <p className="section-subtitle">The qualities that make me the right partner for your brand's journey.</p>
        </motion.div>
        <motion.div 
          className="reasons-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {reasons.map((reason, index) => (
            <motion.div 
              key={index} 
              className="reason-card"
              variants={cardVariants}
              whileHover={{ 
                scale: 1.08, 
                y: -10, 
                boxShadow: "0 20px 50px rgba(245, 197, 24, 0.12), 0 0 40px rgba(245, 197, 24, 0.05)",
                transition: { duration: 0.3 }
              }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div 
                className="reason-icon"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: index * 0.5 }}
                whileHover={{ scale: 1.3, rotate: 15 }}
              >
                {reason.icon}
              </motion.div>
              <h3 className="reason-title">{reason.title}</h3>
              <p className="reason-description">{reason.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default WhyChooseMe
