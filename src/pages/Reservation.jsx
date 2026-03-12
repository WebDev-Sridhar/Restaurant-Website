import { motion } from 'framer-motion'
import ReservationForm from '../components/reservation/ReservationForm'

export default function Reservation() {
  return (
    <main className="min-h-screen bg-bg-primary pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?w=1400&q=80"
            alt="Reserve a table"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/85" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-primary" />
        </div>

        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <span className="section-label">Plan Your Visit</span>
            <h1 className="section-title mt-2">Reserve a Table</h1>
            <div className="w-12 h-px bg-accent mx-auto mt-4" />
            <p className="text-text-muted text-sm max-w-md mx-auto">
              Book your table and pre-order your favourite dishes. We'll have
              everything ready the moment you arrive.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Form section */}
      <section className="pb-24">
        <div className="container-custom max-w-5xl">
          <ReservationForm />
        </div>
      </section>
    </main>
  )
}
