import { motion } from 'framer-motion'
import { FaInstagram, FaFacebook, FaYoutube, FaPalette, FaRobot, FaVideo, FaCalendarAlt } from 'react-icons/fa'
import './About.css'

const About = () => {
  const skills = [
    { icon: <FaInstagram />, name: 'Instagram Marketing' },
    { icon: <FaFacebook />, name: 'Facebook Marketing' },
    { icon: <FaYoutube />, name: 'Social Media Strategy' },
    { icon: <FaPalette />, name: 'Canva Design' },
    { icon: <FaRobot />, name: 'AI Ads Creation' },
    { icon: <FaVideo />, name: 'Video Editing' },
    { icon: <FaCalendarAlt />, name: 'Content Planning' },
  ]

  const tools = ['Poster Designing', 'Video Editing', 'Social Media Management', 'Meta Ads', 'Google Ads', 'AI Ads']

  const skillVariants = {
    hidden: { opacity: 0, x: 40 },
    visible: (i) => ({
      opacity: 1, x: 0,
      transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" }
    })
  }

  return (
    <section id="about" className="section about">
      {/* Thor lightning background effects */}
      <div className="about-bg">
        <div className="about-particles">
          {[...Array(15)].map((_, i) => (
            <span key={i} className="about-particle" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${4 + Math.random() * 4}s`,
            }}></span>
          ))}
        </div>
        <motion.div 
          className="about-orb orb-1"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
        />
        <motion.div 
          className="about-orb orb-2"
          animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 2 }}
        />
        {/* Lightning bolts */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="lightning-bolt"
            style={{ left: `${20 + i * 30}%` }}
            animate={{ opacity: [0, 0.8, 0], scaleY: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 + i, delay: i * 2, ease: "easeInOut" }}
          />
        ))}
      </div>
      <div className="container">
        <div className="about-grid">
          <motion.div 
            className="about-photo"
            initial={{ opacity: 0, x: -60, rotate: -3 }}
            whileInView={{ opacity: 1, x: 0, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <motion.img 
              src="/image_2.jpg" 
              alt="Srikarthick"
              whileHover={{ scale: 1.03, rotate: 1 }}
              transition={{ duration: 0.4 }}
            />
            <div className="about-photo-decoration"></div>
            <motion.div 
              className="experience-badge"
              initial={{ scale: 0, rotate: -20 }}
              whileInView={{ scale: 1, rotate: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, type: "spring", stiffness: 200, damping: 12 }}
              whileHover={{ scale: 1.1, rotate: 5 }}
            >
              <motion.span 
                className="number"
                animate={{ textShadow: ["0 0 5px rgba(255,255,255,0.3)", "0 0 15px rgba(255,255,255,0.6)", "0 0 5px rgba(255,255,255,0.3)"] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                1+
              </motion.span>
              <span className="label">Years in Action</span>
            </motion.div>
          </motion.div>
          <motion.div 
            className="about-content"
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
          >
            <motion.div 
              className="section-tag"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.4 }}
            >
              Origin Story
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
            >
              The Hero Behind Your Brand's Growth
            </motion.h2>
            <motion.p 
              className="about-intro"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.6 }}
            >
              Hi, I'm <strong>Srikarthick</strong>, a passionate Social Media Marketer and creative content 
              creator from Tamil Nadu, India. I help businesses grow their online presence through engaging 
              social media content, Canva designs, AI-powered ads, reels, and video editing.
            </motion.p>
            <motion.p 
              className="about-detail"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.7, duration: 0.6 }}
            >
              Like every Marvel hero has a purpose — mine is delivering creative, affordable, and modern 
              marketing solutions that help brands attract more audience and build an unstoppable digital presence.
            </motion.p>
            <div className="about-tools">
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.8 }}
              >
                🛠️ My Gear
              </motion.h3>
              <div className="tools-grid">
                {tools.map((tool, i) => (
                  <motion.span 
                    key={tool} 
                    className="tool-badge"
                    initial={{ opacity: 0, scale: 0, rotate: -10 }}
                    whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.9 + i * 0.08, type: "spring", stiffness: 200 }}
                    whileHover={{ scale: 1.15, y: -4, rotate: 3 }}
                  >
                    {tool}
                  </motion.span>
                ))}
              </div>
            </div>
            <div className="about-skills">
              <motion.h3
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
              >
                ⚡ Power Set
              </motion.h3>
              <div className="skills-list">
                {skills.map((skill, i) => (
                  <motion.div 
                    key={skill.name} 
                    className="skill-item"
                    custom={i}
                    variants={skillVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    whileHover={{ x: 12, scale: 1.03, boxShadow: "0 4px 20px rgba(226, 54, 54, 0.15)" }}
                  >
                    <motion.span 
                      className="skill-icon"
                      whileHover={{ rotate: [-10, 10, -10, 0], scale: 1.2 }}
                      transition={{ duration: 0.4 }}
                    >
                      {skill.icon}
                    </motion.span>
                    <span className="skill-name">{skill.name}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
