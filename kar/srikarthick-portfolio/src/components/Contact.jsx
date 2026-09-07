import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaInstagram, FaLinkedin, FaFacebook, FaPaperPlane } from 'react-icons/fa'
import './Contact.css'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', service: '', message: '' })

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value })

  const handleSubmit = (e) => {
    e.preventDefault()
    const msg = `Hi Srikarthick! I'm ${formData.name}. I'm interested in ${formData.service}. ${formData.message}`
    window.open(`https://wa.me/918925176190?text=${encodeURIComponent(msg)}`, '_blank')
  }

  const contactItems = [
    { icon: <FaEnvelope />, title: 'Email', content: 'Srikarthickcs06@gmail.com', href: 'mailto:Srikarthickcs06@gmail.com' },
    { icon: <FaPhone />, title: 'Phone / WhatsApp', content: '+91 8925176190', href: 'tel:+918925176190' },
    { icon: <FaMapMarkerAlt />, title: 'Location', content: 'Tamil Nadu, India', href: null },
  ]

  return (
    <section id="contact" className="section contact">
      {/* Avengers energy background */}
      <div className="avengers-bg">
        <div className="avengers-particles">
          {[...Array(12)].map((_, i) => (
            <span key={i} className="avengers-particle" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
              background: i % 2 === 0 ? '#2563eb' : '#eab308'
            }}></span>
          ))}
        </div>
        <motion.div 
          className="avengers-orb orb-1"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        />
        <motion.div 
          className="avengers-orb orb-2"
          animate={{ scale: [1, 1.3, 1], opacity: [0.15, 0.35, 0.15] }}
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
            Contact
          </motion.div>
          <motion.div 
            className="marvel-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <h2 className="section-title">Ready to Assemble?</h2>
          <p className="section-subtitle">Let's discuss how I can help your brand become unstoppable.</p>
        </motion.div>
        <div className="contact-grid">
          <motion.div 
            className="contact-info" 
            initial={{ opacity: 0, x: -50 }} 
            whileInView={{ opacity: 1, x: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.7 }}
          >
            {contactItems.map((item, i) => (
              <motion.div 
                key={i}
                className="contact-item"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 + i * 0.15, duration: 0.5 }}
                whileHover={{ x: 8, transition: { duration: 0.2 } }}
              >
                <motion.div 
                  className="contact-icon"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                >
                  {item.icon}
                </motion.div>
                <div>
                  <h4>{item.title}</h4>
                  {item.href ? (
                    <a href={item.href}>{item.content}</a>
                  ) : (
                    <p>{item.content}</p>
                  )}
                </div>
              </motion.div>
            ))}
            <motion.div 
              className="contact-socials"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <h4>Follow Me</h4>
              <div className="social-links">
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
                    whileHover={{ scale: 1.2, rotate: 8, y: -4 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    {social.icon}
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </motion.div>
          <motion.form 
            className="contact-form" 
            onSubmit={handleSubmit} 
            initial={{ opacity: 0, x: 50, rotateY: -5 }} 
            whileInView={{ opacity: 1, x: 0, rotateY: 0 }} 
            viewport={{ once: true }} 
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <motion.div 
              className="form-group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
            >
              <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
            </motion.div>
            <motion.div 
              className="form-group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              <input type="email" name="email" placeholder="Your Email" value={formData.email} onChange={handleChange} required />
            </motion.div>
            <motion.div 
              className="form-group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
            >
              <select name="service" value={formData.service} onChange={handleChange} required>
                <option value="">Select a Service</option>
                <option value="Social Media Management">Social Media Management</option>
                <option value="Instagram & Facebook Growth">Instagram & Facebook Growth</option>
                <option value="Canva Post Design">Canva Post Design</option>
                <option value="AI Reels & Video Ads">AI Reels & Video Ads</option>
                <option value="Content Calendar">Content Calendar</option>
                <option value="Profile Optimization">Profile Optimization</option>
                <option value="Video Editing">Video Editing</option>
                <option value="Meta Ads">Meta Ads</option>
              </select>
            </motion.div>
            <motion.div 
              className="form-group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7 }}
            >
              <textarea name="message" placeholder="Tell me about your mission..." rows="5" value={formData.message} onChange={handleChange} required></textarea>
            </motion.div>
            <motion.button 
              type="submit" 
              className="btn btn-primary form-btn" 
              whileHover={{ scale: 1.03, boxShadow: "0 10px 40px rgba(226, 54, 54, 0.5)" }} 
              whileTap={{ scale: 0.95 }}
            >
              <FaPaperPlane /> Send via WhatsApp
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

export default Contact
