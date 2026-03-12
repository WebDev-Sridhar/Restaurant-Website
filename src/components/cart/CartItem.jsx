import { motion } from 'framer-motion'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/formatPrice'
import { PlusIcon, MinusIcon, CloseIcon } from '../../icons/icons'

export default function CartItem({ item }) {
  const { removeItem, updateQuantity } = useCart()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
      transition={{ duration: 0.3 }}
      className="flex items-center gap-3 py-4 border-b border-border-color last:border-0"
    >
      {/* Thumbnail */}
      <div className="w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-white text-sm font-medium truncate">{item.name}</p>
        <p className="text-accent text-xs font-semibold mt-0.5">{formatPrice(item.price)}</p>

        {/* Qty controls */}
        <div className="flex items-center gap-2 mt-2">
          <button
            onClick={() => updateQuantity(item.id, item.quantity - 1)}
            className="w-6 h-6 rounded-full border border-border-color flex items-center justify-center text-text-muted hover:border-accent hover:text-accent transition-colors duration-200"
          >
            <MinusIcon className="w-3 h-3" />
          </button>
          <span className="text-white text-xs w-4 text-center">{item.quantity}</span>
          <button
            onClick={() => updateQuantity(item.id, item.quantity + 1)}
            className="w-6 h-6 rounded-full border border-border-color flex items-center justify-center text-text-muted hover:border-accent hover:text-accent transition-colors duration-200"
          >
            <PlusIcon className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Subtotal + Remove */}
      <div className="flex flex-col items-end gap-2">
        <p className="text-white text-sm font-semibold">{formatPrice(item.price * item.quantity)}</p>
        <button
          onClick={() => removeItem(item.id)}
          className="text-text-muted hover:text-red-400 transition-colors duration-200"
          aria-label="Remove item"
        >
          <CloseIcon className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  )
}
