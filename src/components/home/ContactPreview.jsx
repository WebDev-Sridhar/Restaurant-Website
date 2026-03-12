import { motion } from 'framer-motion'
import { PhoneIcon, LocationIcon, ClockIcon } from '../../icons/icons'
import restaurantData from '../../data/restaurantData'

const cards = [
  {
    icon: LocationIcon,
    title: 'Find Us',
    lines: [restaurantData.address.full],
  },
  {
    icon: PhoneIcon,
    title: 'Call Us',
    lines: [restaurantData.phone, restaurantData.email],
  },
  {
    icon: ClockIcon,
    title: 'Open Hours',
    lines: restaurantData.hours.map((h) => `${h.days}: ${h.time}`),
  },
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function ContactPreview() {
  return (
    <section className="py-24 bg-bg-primary relative">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 space-y-4"
        >
          <span className="section-label">Get in Touch</span>
          <h2 className="section-title">Visit Us</h2>
          <div className="w-12 h-px bg-accent mx-auto" />
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {cards.map((card) => (
            <motion.div
              key={card.title}
              variants={fadeUp}
              className="card-surface p-8 text-center space-y-4 hover:border-accent/30 hover:-translate-y-1 transition-all duration-300 hover:shadow-gold"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center mx-auto">
                <card.icon className="w-5 h-5 text-accent" />
              </div>
              <h3 className="font-playfair text-white text-lg font-semibold">{card.title}</h3>
              <div className="space-y-1">
                {card.lines.map((line, i) => (
                  <p key={i} className="text-text-muted text-sm leading-relaxed">
                    {line}
                  </p>
                ))}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
