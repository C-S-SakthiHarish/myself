import { motion } from 'framer-motion'
import { FaCheck, FaStar, FaCrown, FaShieldAlt } from 'react-icons/fa'
import './Pricing.css'

const Pricing = () => {
  const plans = [
    { name: 'Starter Package', price: '₹2,999', period: '/month', description: 'Best for small local businesses starting online presence.', features: ['8 Posts/Reels', 'Basic Poster Designs', 'Captions & Hashtags', 'Story Posting', 'Profile Optimization', 'Basic Engagement Support'], popular: false, icon: <FaShieldAlt /> },
    { name: 'Standard Package', price: '₹5,999', period: '/month', description: 'Best for businesses wanting better reach and customer growth.', features: ['12–15 Reels/Posts', 'Creative Reel Editing', 'Story Designs & Updates', 'Monthly Content Planning', 'Branding Support', 'Basic Meta Ads Guidance', 'WhatsApp/Google Profile Setup'], popular: true, icon: <FaStar /> },
    { name: 'Premium Package', price: '₹9,999', period: '/month', description: 'Best for businesses serious about online growth and branding.', features: ['20+ Creative Reels & Posts', 'Cinematic Product/Food Videos', 'Advanced Reel Editing', 'AI Ad Video Creation', 'Full Branding Support', 'Meta Ads Setup & Management', 'Weekly Growth Strategy', 'Priority Support'], popular: false, icon: <FaCrown /> },
  ]

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } }
  }

  const cardVariants = {
    hidden: { opacity: 0, y: 80, rotateY: -10 },
    visible: { 
      opacity: 1, y: 0, rotateY: 0,
      transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }
    }
  }

  return (
    <section id="pricing" className="section pricing">
      {/* Black Panther vibranium energy background */}
      <div className="pricing-bg">
        <div className="vibranium-particles">
          {[...Array(15)].map((_, i) => (
            <span key={i} className="vibranium-particle" style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 5}s`,
            }}></span>
          ))}
        </div>
        <motion.div 
          className="kinetic-wave wave-1"
          animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeOut" }}
        />
        <motion.div 
          className="kinetic-wave wave-2"
          animate={{ scale: [1, 2.5], opacity: [0.3, 0] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeOut", delay: 2 }}
        />
        <motion.div 
          className="pricing-orb orb-1"
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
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
            Plans
          </motion.div>
          <motion.div 
            className="marvel-line"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.3 }}
          />
          <h2 className="section-title">Choose Your Power Level</h2>
          <p className="section-subtitle">Select the plan that matches your brand's ambition. No hidden fees.</p>
        </motion.div>
        <motion.div 
          className="pricing-grid"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {plans.map((plan, index) => (
            <motion.div 
              key={index} 
              className={`pricing-card ${plan.popular ? 'popular' : ''}`}
              variants={cardVariants}
              whileHover={{ 
                y: -12, 
                scale: plan.popular ? 1.05 : 1.03,
                transition: { duration: 0.3 }
              }}
            >
              {plan.popular && (
                <motion.div 
                  className="popular-badge"
                  animate={{ boxShadow: ["0 4px 15px rgba(226, 54, 54, 0.4)", "0 4px 25px rgba(226, 54, 54, 0.7)", "0 4px 15px rgba(226, 54, 54, 0.4)"] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                >
                  <FaStar /> Most Popular
                </motion.div>
              )}
              <h3 className="plan-name">{plan.name}</h3>
              <motion.div 
                className="plan-price"
                initial={{ scale: 0.8 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + index * 0.15, type: "spring", stiffness: 200 }}
              >
                <span className="price">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </motion.div>
              <p className="plan-description">{plan.description}</p>
              <ul className="plan-features">
                {plan.features.map((feature, i) => (
                  <motion.li 
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.08 }}
                  >
                    <FaCheck className="check-icon" />{feature}
                  </motion.li>
                ))}
              </ul>
              <motion.a 
                href="#contact" 
                className={`btn ${plan.popular ? 'btn-primary' : 'btn-outline'} plan-btn`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get Started
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default Pricing
