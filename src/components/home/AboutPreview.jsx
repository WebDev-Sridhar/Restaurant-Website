import { motion } from 'framer-motion'
import restaurantData from '../../data/restaurantData'

export default function AboutPreview() {
  return (
    <section className="py-24 bg-bg-secondary relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border-color to-transparent" />

      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative">
              {/* Main image */}
              <div className="rounded-2xl overflow-hidden aspect-[4/5]">
                <img
                  src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=85"
                  alt="Restaurant interior"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
              </div>

              {/* Accent card overlay */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="absolute -bottom-6 -right-6 glass border border-border-color rounded-2xl p-6 shadow-card w-48"
              >
                <p className="font-playfair text-4xl font-bold text-accent">25+</p>
                <p className="text-text-muted text-xs mt-1 leading-relaxed">Years of authentic South Indian cuisine</p>
              </motion.div>

              {/* Gold corner accent */}
              <div className="absolute -top-4 -left-4 w-16 h-16 border-l-2 border-t-2 border-accent rounded-tl-lg opacity-60" />
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-r-2 border-b-2 border-accent rounded-br-lg opacity-60 mr-12 mb-12" />
            </div>
          </motion.div>

          {/* Right — Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="space-y-8 order-1 lg:order-2"
          >
            <div className="space-y-4">
              <span className="section-label">Our Story</span>
              <h2 className="section-title">
                A Legacy of
                <br />
                <span className="text-gradient-gold italic">Authentic Flavours</span>
              </h2>
              <div className="w-12 h-px bg-accent" />
            </div>

            <p className="text-text-muted leading-relaxed">
              {restaurantData.about.full}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-6 pt-4">
              {restaurantData.stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <p className="font-playfair text-3xl font-bold text-accent">{stat.value}</p>
                  <p className="text-text-muted text-xs">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
