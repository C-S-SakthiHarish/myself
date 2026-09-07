import { motion } from 'framer-motion'
import { FaCheckCircle, FaSpinner, FaRocket, FaCrosshairs } from 'react-icons/fa'
import './Projects.css'

const Projects = () => {
  const projects = [
    {
      title: 'Social Media Growth Campaign for Local Café',
      category: 'Mission 01',
      description: 'Created a social media content strategy for a local café brand to improve Instagram engagement and online visibility. Designed creative Canva posts, promotional reels, and story content.',
      highlights: ['Instagram Growth', 'Content Strategy', 'Canva Design', 'Hashtag Research'],
      color: '#dc143c',
      stoneColor: 'reality',
    },
    {
      title: 'Meta Ads Campaign – K2V (Kadal 2 Veedu)',
      category: 'Mission 02',
      description: 'Planned, created, and managed Meta Ads campaigns across Facebook and Instagram to improve brand awareness, audience engagement, and customer reach.',
      highlights: ['Meta Ads', 'Campaign Management', 'Audience Targeting', 'Performance Analysis'],
      color: '#ffd700',
      stoneColor: 'mind',
    },
    {
      title: 'AI Video Ads & Branding for Clothing Store',
      category: 'Mission 03',
      description: 'Developed creative social media marketing content for a fashion clothing brand using AI-powered video ads and modern Instagram designs.',
      highlights: ['AI Video Ads', 'Brand Design', 'Reels Creation', 'Fashion Marketing'],
      color: '#00e676',
      stoneColor: 'time',
    },
    {
      title: 'Social Media Management – Sibling BBQ Shop',
      category: 'Mission 04',
      description: 'Currently managing complete social media presence for Sibling BBQ Shop, including content creation, posting strategy, engagement, and brand growth across platforms.',
      highlights: ['Social Media Management', 'Content Creation', 'Brand Growth', 'Engagement'],
      color: '#1e90ff',
      stoneColor: 'space',
      active: true,
    },
  ]

  return (
    <section id="projects" className="section projects">
      {/* Animated background elements */}
      <div className="projects-bg">
        <div className="mission-grid-lines"></div>
        <motion.div 
          className="projects-orb orb-left"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
        />
        <motion.div 
          className="projects-orb orb-right"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.5, 0.2] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut", delay: 1.5 }}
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
            initial={{ scale: 0, rotate: -15 }}
            whileInView={{ scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
          >
            <FaCrosshairs style={{ marginRight: '6px' }} /> Missions
          </motion.div>
          <motion.div 
            className="marvel-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <h2 className="section-title">Completed Missions</h2>
          <p className="section-subtitle">Real results from real campaigns. Every mission accomplished successfully.</p>
        </motion.div>

        {/* Timeline layout */}
        <div className="missions-timeline">
          {/* Vertical timeline line */}
          <motion.div 
            className="timeline-line"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />

          {projects.map((project, index) => (
            <motion.div 
              key={index} 
              className={`mission-item ${index % 2 === 0 ? 'left' : 'right'} ${project.active ? 'active' : ''}`}
              initial={{ 
                opacity: 0, 
                x: index % 2 === 0 ? -80 : 80,
                rotateY: index % 2 === 0 ? -15 : 15
              }}
              whileInView={{ opacity: 1, x: 0, rotateY: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {/* Timeline node */}
              <motion.div 
                className={`timeline-node stone-${project.stoneColor}`}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.2, type: "spring", stiffness: 300, damping: 15 }}
                animate={project.active ? { 
                  boxShadow: [`0 0 10px ${project.color}`, `0 0 30px ${project.color}`, `0 0 10px ${project.color}`],
                  scale: [1, 1.2, 1]
                } : {
                  boxShadow: [`0 0 5px ${project.color}40`, `0 0 15px ${project.color}80`, `0 0 5px ${project.color}40`]
                }}
                whileHover={{ scale: 1.4 }}
              >
                {project.active ? <FaSpinner className="node-icon spinning" /> : <FaCheckCircle className="node-icon" />}
              </motion.div>

              {/* Mission card */}
              <motion.div 
                className="mission-card"
                style={{ '--card-color': project.color }}
                whileHover={{ 
                  scale: 1.03, 
                  y: -5,
                  boxShadow: `0 25px 60px rgba(0,0,0,0.4), 0 0 40px ${project.color}20, inset 0 0 30px ${project.color}05`
                }}
                transition={{ duration: 0.3 }}
              >
                {/* Card top glow bar */}
                <motion.div 
                  className="card-glow-bar"
                  style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
                  animate={{ opacity: [0.5, 1, 0.5] }}
                  transition={{ repeat: Infinity, duration: 2, delay: index * 0.3 }}
                />

                {/* Mission number badge */}
                <motion.div 
                  className="mission-badge"
                  style={{ background: `${project.color}15`, borderColor: `${project.color}40`, color: project.color }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <FaRocket className="mission-badge-icon" />
                  <span>{project.category}</span>
                </motion.div>

                <h3 className="mission-title">{project.title}</h3>
                <p className="mission-description">{project.description}</p>

                {/* Skill tags with stagger */}
                <div className="mission-tags">
                  {project.highlights.map((h, i) => (
                    <motion.span 
                      key={i} 
                      className="mission-tag"
                      style={{ borderColor: `${project.color}50`, color: project.color }}
                      initial={{ opacity: 0, scale: 0.7 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.6 + index * 0.2 + i * 0.08, type: "spring", stiffness: 200 }}
                      whileHover={{ 
                        scale: 1.12, 
                        backgroundColor: `${project.color}15`,
                        boxShadow: `0 0 12px ${project.color}30`
                      }}
                    >
                      {h}
                    </motion.span>
                  ))}
                </div>

                {/* Status */}
                <motion.div 
                  className="mission-status"
                  animate={project.active ? { opacity: [0.7, 1, 0.7] } : {}}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <motion.span 
                    className="mission-status-dot" 
                    style={{ background: project.active ? '#1e90ff' : project.color }}
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.5, 1] }}
                    transition={{ repeat: Infinity, duration: 1.5 }}
                  />
                  <span className="mission-status-text">
                    {project.active ? '⚡ Mission In Progress' : '✓ Mission Complete'}
                  </span>
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
