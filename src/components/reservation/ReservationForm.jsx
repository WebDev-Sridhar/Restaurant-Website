import { motion } from 'framer-motion'
import { useReservation } from '../../context/ReservationContext'
import { useCart } from '../../context/CartContext'
import { generateReservationURL } from '../../utils/whatsappOrder'
import { formatPrice } from '../../utils/formatPrice'
import { WhatsAppIcon, UsersIcon, PhoneIcon, ClockIcon, ReservationIcon } from '../../icons/icons'
import restaurantData from '../../data/restaurantData'

const fieldVariant = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

const TIME_SLOTS = [
  '07:00 AM', '08:00 AM', '09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM',
  '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM',
  '07:00 PM', '08:00 PM', '09:00 PM', '10:00 PM', '11:00 PM',
]

export default function ReservationForm() {
  const { reservation, updateField } = useReservation()
  const { items, totalPrice } = useCart()

  const today = new Date().toISOString().split('T')[0]

  const handleSubmit = (e) => {
    e.preventDefault()
    const url = generateReservationURL(reservation, items, restaurantData)
    window.open(url, '_blank')
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
      {/* Form */}
      <motion.form
        variants={container}
        initial="hidden"
        animate="visible"
        onSubmit={handleSubmit}
        className="lg:col-span-3 space-y-6"
      >
        {/* Name */}
        <motion.div variants={fieldVariant} className="space-y-2">
          <label className="block text-text-muted text-xs tracking-wider uppercase">
            Full Name *
          </label>
          <input
            type="text"
            required
            placeholder="e.g. Priya Kumar"
            value={reservation.name}
            onChange={(e) => updateField('name', e.target.value)}
            className="input-field"
          />
        </motion.div>

        {/* Phone */}
        <motion.div variants={fieldVariant} className="space-y-2">
          <label className="block text-text-muted text-xs tracking-wider uppercase">
            Phone Number *
          </label>
          <input
            type="tel"
            required
            placeholder="+91 98765 43210"
            value={reservation.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className="input-field"
          />
        </motion.div>

        {/* Date + Guests (side by side) */}
        <motion.div variants={fieldVariant} className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="block text-text-muted text-xs tracking-wider uppercase">
              Date *
            </label>
            <input
              type="date"
              required
              min={today}
              value={reservation.date}
              onChange={(e) => updateField('date', e.target.value)}
              className="input-field"
            />
          </div>
          <div className="space-y-2">
            <label className="block text-text-muted text-xs tracking-wider uppercase">
              Guests *
            </label>
            <select
              required
              value={reservation.guests}
              onChange={(e) => updateField('guests', e.target.value)}
              className="input-field"
            >
              {[1, 2, 3, 4, 5, 6, 7, 8, 10, 12, 15, 20].map((n) => (
                <option key={n} value={n} className="bg-surface">
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </div>
        </motion.div>

        {/* Time */}
        <motion.div variants={fieldVariant} className="space-y-2">
          <label className="block text-text-muted text-xs tracking-wider uppercase">
            Preferred Time *
          </label>
          <select
            required
            value={reservation.time}
            onChange={(e) => updateField('time', e.target.value)}
            className="input-field"
          >
            <option value="" className="bg-surface">Select a time</option>
            {TIME_SLOTS.map((t) => (
              <option key={t} value={t} className="bg-surface">
                {t}
              </option>
            ))}
          </select>
        </motion.div>

        {/* Submit */}
        <motion.button
          variants={fieldVariant}
          type="submit"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          className="w-full flex items-center justify-center gap-3 bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-xl transition-colors duration-300 text-sm tracking-wide"
        >
          <WhatsAppIcon className="w-5 h-5" />
          Confirm via WhatsApp
        </motion.button>

        <p className="text-text-muted text-xs text-center">
          You'll be redirected to WhatsApp to confirm your reservation.
          Our team will respond within 15 minutes.
        </p>
      </motion.form>

      {/* Order Summary sidebar */}
      <motion.div
        initial={{ opacity: 0, x: 30 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="lg:col-span-2 space-y-4"
      >
        {/* Booking info summary */}
        <div className="card-surface p-6 space-y-4">
          <h3 className="font-playfair text-white font-semibold">Booking Details</h3>
          <div className="w-8 h-px bg-accent" />
          <div className="space-y-3 text-sm">
            <div className="flex items-center gap-3">
              <ReservationIcon className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-text-muted">
                {reservation.date || '—'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <ClockIcon className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-text-muted">
                {reservation.time || '—'}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <UsersIcon className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-text-muted">
                {reservation.guests} Guest{reservation.guests > 1 ? 's' : ''}
              </span>
            </div>
            <div className="flex items-center gap-3">
              <PhoneIcon className="w-4 h-4 text-accent flex-shrink-0" />
              <span className="text-text-muted">
                {reservation.phone || '—'}
              </span>
            </div>
          </div>
        </div>

        {/* Cart summary */}
        <div className="card-surface p-6 space-y-4">
          <h3 className="font-playfair text-white font-semibold">Pre-ordered Items</h3>
          <div className="w-8 h-px bg-accent" />

          {items.length === 0 ? (
            <div className="text-center py-4">
              <p className="text-text-muted text-xs">No items added yet.</p>
              <p className="text-text-muted text-xs mt-1">
                Browse the{' '}
                <a href="/menu" className="text-accent hover:underline">Menu</a>{' '}
                to pre-order food for your table.
              </p>
            </div>
          ) : (
            <>
              <div className="space-y-3 max-h-64 overflow-y-auto">
                {items.map((item) => (
                  <div key={item.id} className="flex justify-between items-center text-sm">
                    <div>
                      <p className="text-white text-xs">{item.name}</p>
                      <p className="text-text-muted text-[11px]">× {item.quantity}</p>
                    </div>
                    <span className="text-accent text-xs font-semibold">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-border-color pt-3 flex justify-between">
                <span className="text-text-muted text-sm">Total</span>
                <span className="text-white font-playfair font-semibold">
                  {formatPrice(totalPrice)}
                </span>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  )
}
