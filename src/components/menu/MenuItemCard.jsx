import { motion } from 'framer-motion'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/formatPrice'
import { PlusIcon, CheckIcon } from '../../icons/icons'
import { useState } from 'react'

export default function MenuItemCard({ item }) {
  const { addItem } = useCart()
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    addItem(item)
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="group card-surface overflow-hidden hover:border-accent/20 hover:shadow-card-hover"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3]">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

        {/* Veg / Non-veg indicator */}
        <div
          className={`absolute top-3 left-3 w-5 h-5 rounded-sm border-2 flex items-center justify-center bg-bg-primary/80 ${
            item.isVeg ? 'border-green-400' : 'border-red-400'
          }`}
        >
          <div className={`w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-green-400' : 'bg-red-400'}`} />
        </div>

        {/* Badges */}
        <div className="absolute top-3 right-3 flex flex-col gap-1 items-end">
          {item.isBestseller && (
            <span className="bg-accent text-black text-[9px] font-bold px-2 py-0.5 rounded-full">
              BESTSELLER
            </span>
          )}
          {item.isSpicy && (
            <span className="bg-red-900/80 text-red-300 text-[9px] font-semibold px-2 py-0.5 rounded-full border border-red-700/50">
              🌶 SPICY
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-white text-sm leading-snug">{item.name}</h3>
        <p className="text-text-muted text-xs leading-relaxed line-clamp-2">{item.description}</p>

        <div className="flex items-center justify-between pt-1">
          <span className="font-playfair text-accent font-semibold text-base">
            {formatPrice(item.price)}
          </span>

          <motion.button
            onClick={handleAdd}
            whileTap={{ scale: 0.92 }}
            className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full border transition-all duration-300 ${
              added
                ? 'bg-green-600/20 border-green-600/40 text-green-400'
                : 'bg-transparent border-border-color text-text-muted hover:bg-accent hover:border-accent hover:text-black'
            }`}
            aria-label={`Add ${item.name} to cart`}
          >
            {added ? (
              <>
                <CheckIcon className="w-3 h-3" /> Added
              </>
            ) : (
              <>
                <PlusIcon className="w-3 h-3" /> Add
              </>
            )}
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}
