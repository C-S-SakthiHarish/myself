import { motion } from 'framer-motion'
import { FaInstagram, FaLinkedin, FaFacebook, FaHeart, FaBolt, FaEnvelope, FaPhone, FaMapMarkerAlt, FaRocket } from 'react-icons/fa'
import './Footer.css'

const Footer = () => {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  }

  const linkVariants = {
    hidden: { opacity: 0, x: -15 },
    visible: (i) => ({
      opacity: 1, x: 0,
      transition: { delay: i * 0.08, duration: 0.4 }
    })
  }

  const quickLinks = ['Home', 'About', 'Services', 'Pricing', 'Projects', 'Contact']
  const serviceLinks = ['Social Media Management', 'Instagram Growth', 'Canva Design', 'AI Video Ads', 'Meta Ads', 'Video Editing']
  const socials = [
    { href: "https://www.instagram.com/sri_karthick_0_0_6", icon: <FaInstagram />, label: "Instagram" },
    { href: "https://www.linkedin.com/in/sri-karthick-c-s", icon: <FaLinkedin />, label: "LinkedIn" },
    { href: "https://www.facebook.com/profile.php?id=61582409625555", icon: <FaFacebook />, label: "Facebook" }
  ]

  return (
    <footer className="footer">
      <motion.div 
        className="footer-top-accent"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: "easeOut" }}
      />
      <div className="container">
        {/* CTA Section */}
        <div className="footer-cta">
          <motion.div 
            className="footer-cta-content"
            initial={{ opacity: 0, y: 40, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <motion.span
                animate={{ 
                  rotate: [0, 15, -15, 0], 
                  scale: [1, 1.3, 1],
                  filter: ["drop-shadow(0 0 5px rgba(245,197,24,0.5))", "drop-shadow(0 0 15px rgba(245,197,24,0.9))", "drop-shadow(0 0 5px rgba(245,197,24,0.5))"]
                }}
                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                style={{ display: 'inline-block' }}
              >
                <FaBolt className="cta-icon" />
              </motion.span>
              {' '}Ready to Make Your Brand Unstoppable?
            </motion.h3>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Let's team up and create something extraordinary together.
            </motion.p>
            <motion.a 
              href="#contact" 
              className="btn btn-primary"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: "spring", stiffness: 200 }}
              whileHover={{ 
                scale: 1.1, 
                boxShadow: "0 10px 40px rgba(226, 54, 54, 0.6), 0 0 60px rgba(226, 54, 54, 0.2)" 
              }}
              whileTap={{ scale: 0.92 }}
            >
              <FaRocket style={{ marginRight: '8px' }} /> Let's Talk
            </motion.a>
          </motion.div>
        </div>

        {/* Footer Content Grid */}
        <motion.div 
          className="footer-content"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Brand column */}
          <motion.div className="footer-brand" variants={itemVariants}>
            <motion.span 
              className="footer-logo"
              whileHover={{ scale: 1.05, textShadow: "0 0 20px rgba(226, 54, 54, 0.6)" }}
            >
              SRIKARTHICK
            </motion.span>
            <motion.p 
              className="footer-tagline"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
            >
              Your brand's superhero in the digital world. Creative social media marketing that delivers real results.
            </motion.p>
            <div className="footer-contact-info">
              {[
                { icon: <FaEnvelope />, text: 'Srikarthickcs06@gmail.com' },
                { icon: <FaPhone />, text: '+91 8925176190' },
                { icon: <FaMapMarkerAlt />, text: 'Tamil Nadu, India' }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  className="footer-contact-item"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.12, duration: 0.5 }}
                  whileHover={{ x: 6, color: '#e23636', transition: { duration: 0.2 } }}
                >
                  {item.icon}
                  <span>{item.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links column */}
          <motion.div className="footer-links" variants={itemVariants}>
            <motion.h4
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              Quick Links
            </motion.h4>
            <ul>
              {quickLinks.map((link, i) => (
                <motion.li 
                  key={link}
                  custom={i}
                  variants={linkVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ x: 8, color: '#f5c518', transition: { duration: 0.2 } }}
                >
                  <a href={`#${link.toLowerCase()}`}>{link}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Services column */}
          <motion.div className="footer-links" variants={itemVariants}>
            <motion.h4
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
            >
              Services
            </motion.h4>
            <ul>
              {serviceLinks.map((service, i) => (
                <motion.li 
                  key={service}
                  custom={i}
                  variants={linkVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  whileHover={{ x: 8, color: '#f5c518', transition: { duration: 0.2 } }}
                >
                  <a href="#services">{service}</a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Social column */}
          <motion.div className="footer-social" variants={itemVariants}>
            <motion.h4
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              Follow Me
            </motion.h4>
            <div className="footer-social-links">
              {socials.map((social, i) => (
                <motion.a 
                  key={i}
                  href={social.href} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  aria-label={social.label}
                  initial={{ opacity: 0, scale: 0, rotate: -30 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + i * 0.15, type: "spring", stiffness: 200, damping: 12 }}
                  whileHover={{ 
                    scale: 1.2, 
                    rotate: 10, 
                    y: -6,
                    boxShadow: "0 8px 25px rgba(226, 54, 54, 0.5), 0 0 30px rgba(226, 54, 54, 0.2)" 
                  }}
                  whileTap={{ scale: 0.85 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
            <motion.p 
              className="footer-social-text"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.9 }}
              animate={{ opacity: [0.5, 1, 0.5] }}
            >
              Let's connect and grow together!
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Bottom Bar */}
        <motion.div 
          className="footer-bottom"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <motion.div 
            className="footer-bottom-left"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
          >
            <p>© 2025 Srikarthick. All rights reserved.</p>
          </motion.div>
          <motion.div 
            className="footer-bottom-right"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.7 }}
          >
            <p>
              Made with{' '}
              <motion.span
                style={{ display: 'inline-block' }}
                animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                transition={{ repeat: Infinity, duration: 1.5 }}
              >
                <FaHeart className="heart-icon" />
              </motion.span>
              {' '}& Superpowers
            </p>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
