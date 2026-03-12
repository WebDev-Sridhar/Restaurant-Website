import { motion } from 'framer-motion'
import { useDelivery } from '../../context/DeliveryContext'
import { LocationIcon } from '../../icons/icons'

const fields = [
  { key: 'name',        label: 'Full Name',      placeholder: 'e.g. Priya Kumar',          type: 'text',   required: true  },
  { key: 'phone',       label: 'Phone Number',   placeholder: '+91 98765 43210',           type: 'tel',    required: true  },
  { key: 'addressLine', label: 'Street / Flat',  placeholder: '42, Anna Salai, T. Nagar', type: 'text',   required: true  },
  { key: 'landmark',    label: 'Landmark',        placeholder: 'Near State Bank (optional)', type: 'text', required: false },
  { key: 'pincode',     label: 'Pincode',         placeholder: '600017',                   type: 'text',   required: true  },
]

export default function DeliveryAddressForm() {
  const { mode, status, address, updateAddress } = useDelivery()

  // Only render when delivery is confirmed available
  if (mode !== 'delivery' || status !== 'available') return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="pt-4 mt-2 space-y-3"
    >
      {/* Section heading */}
      <div className="flex items-center gap-2">
        <LocationIcon className="w-4 h-4 text-accent flex-shrink-0" />
        <p className="text-white text-xs font-semibold tracking-wide">Delivery Address</p>
      </div>

      {/* Fields */}
      {fields.map((f) => (
        <div key={f.key} className="space-y-1">
          <label className="block text-text-muted text-[10px] tracking-wider uppercase">
            {f.label}{f.required && <span className="text-accent ml-0.5">*</span>}
          </label>
          <input
            type={f.type}
            placeholder={f.placeholder}
            value={address[f.key]}
            onChange={(e) => updateAddress(f.key, e.target.value)}
            className="input-field text-xs py-2.5"
          />
        </div>
      ))}
    </motion.div>
  )
}
