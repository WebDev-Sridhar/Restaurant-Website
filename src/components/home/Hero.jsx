import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ChevronDownIcon, StarIcon } from '../../icons/icons'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
}
const fadeUp = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.7, ease: 'easeOut' } },
}
const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: 'easeOut' } },
}
const scaleIn = {
  hidden: { scale: 0.85, opacity: 0 },
  visible: { scale: 1, opacity: 1, transition: { duration: 0.9, ease: 'easeOut' } },
}

const floatBadge = {
  animate: { y: [0, -8, 0], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } },
}
const floatBadge2 = {
  animate: { y: [0, 8, 0], transition: { duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 } },
}

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-bg-primary">
      {/* Subtle background glow */}
      <div className="absolute top-1/3 left-1/4 w-96 h-96 bg-accent opacity-[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent opacity-[0.03] rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom w-full pt-28 pb-16 lg:pt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center min-h-[calc(100vh-5rem)]">
          {/* Left — Text content */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="visible"
            className="flex flex-col justify-center space-y-8"
          >
            {/* Label */}
            <motion.div variants={fadeUp} className="flex items-center gap-3">
              <span className="w-10 h-px bg-accent" />
              <span className="section-label">Est. {new Date().getFullYear() - 29}</span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={fadeUp}
              className="font-playfair text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.05] text-white"
            >
              Experience
              <br />
              <span className="text-gradient-gold italic">The Art of</span>
              <br />
              South Indian Cuisine
            </motion.h1>

            {/* Description */}
            <motion.p variants={fadeUp} className="text-text-muted text-lg leading-relaxed max-w-md">
              A 25-year legacy of authentic flavors, crafted with tradition and
              served with the warmth of a true South Indian home.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4 pt-2">
              <Link to="/menu" className="btn-primary">
                Explore Menu
              </Link>
              <Link to="/reservation" className="btn-secondary">
                Reserve a Table
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={fadeIn} className="flex items-center gap-6 pt-4 border-t border-border-color">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <StarIcon key={i} className="w-4 h-4 text-accent" />
                ))}
              </div>
              <p className="text-text-muted text-sm">
                <span className="text-white font-semibold">4.8</span> · Rated by 10,000+ guests
              </p>
            </motion.div>
          </motion.div>

          {/* Right — Hero Image */}
          <motion.div
            variants={scaleIn}
            initial="hidden"
            animate="visible"
            className="relative flex justify-center lg:justify-end"
          >
            {/* Main image container */}
            <div className="relative">
              {/* Gold ring glow */}
              <div className="absolute inset-0 rounded-full bg-accent opacity-10 blur-3xl scale-110" />

              {/* Image frame */}
              <div className="relative w-[360px] h-[360px] md:w-[480px] md:h-[480px] rounded-full overflow-hidden border-2 border-accent/20 shadow-gold-lg">
                <img
                  src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=900&q=90"
                  alt="Signature Biryani"
                  className="w-full h-full object-cover"
                  loading="eager"
                />
                {/* Inner overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
              </div>

              {/* Floating badge — top left */}
              <motion.div
                animate={floatBadge.animate}
                className="absolute -left-8 top-16 glass border border-border-color rounded-2xl px-4 py-3 shadow-card"
              >
                <p className="text-white text-sm font-semibold">⭐ 4.8 Rating</p>
                <p className="text-text-muted text-xs">10,000+ reviews</p>
              </motion.div>

              {/* Floating badge — bottom right */}
              <motion.div
                animate={floatBadge2.animate}
                className="absolute -right-6 bottom-20 glass border border-border-color rounded-2xl px-4 py-3 shadow-card"
              >
                <p className="text-accent text-sm font-semibold font-playfair">200+</p>
                <p className="text-text-muted text-xs">Signature Dishes</p>
              </motion.div>

              {/* Floating badge — top right */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1.2, duration: 0.6 }}
                className="absolute -right-4 top-10 glass border border-accent/30 rounded-xl px-3 py-2 shadow-card"
              >
                <p className="text-xs text-text-muted">Est.</p>
                <p className="text-white font-playfair text-lg font-bold">1995</p>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.8, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-text-muted"
      >
        <span className="text-[10px] tracking-[0.2em] uppercase">Scroll</span>
        <motion.div animate={{ y: [0, 6, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
          <ChevronDownIcon className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>
  )
}
