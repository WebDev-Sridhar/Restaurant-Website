import { motion } from 'framer-motion'
import { useDelivery } from '../../context/DeliveryContext'

const STATUS_CONFIG = {
  checking: {
    text: 'Checking delivery availability...',
    icon: null, // uses spinner
    color: 'text-text-muted',
    bg: 'bg-surface border-border-color',
    spinner: true,
  },
  available: {
    text: 'Delivery available to your location',
    icon: '✅',
    color: 'text-green-400',
    bg: 'bg-green-950/40 border-green-800/40',
    spinner: false,
  },
  unavailable: {
    text: 'Delivery is only available within 5 km of the restaurant. Switched to Pickup.',
    icon: '📍',
    color: 'text-amber-400',
    bg: 'bg-amber-950/40 border-amber-800/40',
    spinner: false,
  },
  denied: {
    text: 'Location access denied. Switched to Pickup.',
    icon: '🔒',
    color: 'text-amber-400',
    bg: 'bg-amber-950/40 border-amber-800/40',
    spinner: false,
  },
}

export default function DeliveryStatus() {
  const { status, mode, distance } = useDelivery()

  const visible = mode === 'delivery' && status !== null
  const cfg = STATUS_CONFIG[status]

  // Unmount immediately when not visible — no AnimatePresence here.
  // A nested AnimatePresence inside the CartDrawer's own AnimatePresence
  // can prevent the outer exit animation from completing, leaving the
  // invisible backdrop fixed in-place and blocking all pointer events.
  if (!visible || !cfg) return null

  return (
    <motion.div
      key={status}
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className={`flex items-start gap-2 px-3 py-2.5 rounded-lg border text-[11px] leading-relaxed ${cfg.bg}`}
    >
      <span className="flex-shrink-0 mt-0.5">
        {cfg.spinner ? (
          <motion.span
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            style={{ display: 'inline-block' }}
          >
            🔄
          </motion.span>
        ) : (
          cfg.icon
        )}
      </span>
      <span className={cfg.color}>
        {cfg.text}
        {status === 'available' && distance !== null && (
          <span className="text-text-muted"> ({distance.toFixed(1)} km away)</span>
        )}
      </span>
    </motion.div>
  )
}
