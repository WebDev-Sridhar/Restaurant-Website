import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'

export default function ReservationCTA() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])

  return (
    <section ref={ref} className="relative py-36 overflow-hidden">
      {/* Parallax background image */}
      <motion.div style={{ y }} className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1400&q=85"
          alt="Restaurant ambiance"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* Gold gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />

      <div className="relative container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-2xl mx-auto space-y-8"
        >
          <div className="space-y-2">
            <p className="section-label">Dine with Us</p>
            <div className="w-12 h-px bg-accent mx-auto" />
          </div>

          <h2 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Reserve Your Table
            <br />
            <span className="text-gradient-gold italic">Tonight</span>
          </h2>

          <p className="text-text-muted text-lg max-w-md mx-auto">
            Join us for an unforgettable South Indian dining experience.
            Pre-order your favourite dishes and let us take care of the rest.
          </p>

          <div className="flex flex-wrap gap-4 justify-center pt-2">
            <Link to="/reservation" className="btn-primary">
              Book a Table
            </Link>
            <Link to="/menu" className="btn-secondary">
              Pre-order Food
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
