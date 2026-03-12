import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import menuItems from '../../data/menuItems'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/formatPrice'
import { PlusIcon, ArrowRightIcon } from '../../icons/icons'

const PREVIEW_CATS = [
  { id: 'biryani', label: 'Biryani' },
  { id: 'starters', label: 'Starters' },
  { id: 'tiffin', label: 'Tiffin' },
]

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function MenuPreview() {
  const [activeCategory, setActiveCategory] = useState('biryani')
  const { addItem } = useCart()

  const filtered = menuItems
    .filter((item) => item.categoryId === activeCategory)
    .slice(0, 6)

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
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="space-y-3">
            <span className="section-label">Taste & Explore</span>
            <h2 className="section-title">From Our Menu</h2>
            <div className="w-12 h-px bg-accent" />
          </div>

          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:gap-4 transition-all duration-300 group self-start md:self-auto"
          >
            Full Menu <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Category pills */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex items-center gap-3 mb-10 overflow-x-auto pb-1"
        >
          {PREVIEW_CATS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                activeCategory === cat.id
                  ? 'bg-accent text-black border-accent'
                  : 'bg-transparent text-text-muted border-border-color hover:border-accent/50 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </motion.div>

        {/* Items grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {filtered.map((item) => (
              <motion.div
                key={item.id}
                variants={fadeUp}
                initial="hidden"
                animate="visible"
                className="group card-surface hover:-translate-y-1 hover:shadow-card-hover hover:border-accent/20 transition-all duration-300"
              >
                {/* Image */}
                <div className="relative overflow-hidden rounded-t-xl h-44">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  {/* Veg indicator */}
                  <div className={`absolute top-3 left-3 w-4 h-4 rounded-sm border-2 flex items-center justify-center ${item.isVeg ? 'border-green-500' : 'border-red-500'}`}>
                    <div className={`w-2 h-2 rounded-full ${item.isVeg ? 'bg-green-500' : 'bg-red-500'}`} />
                  </div>
                  {item.isBestseller && (
                    <span className="absolute top-3 right-3 bg-accent text-black text-[9px] font-bold px-2 py-0.5 rounded-full">
                      BESTSELLER
                    </span>
                  )}
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  <h3 className="font-semibold text-white text-sm">{item.name}</h3>
                  <p className="text-text-muted text-xs leading-relaxed line-clamp-2">{item.description}</p>
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-accent font-semibold font-playfair">{formatPrice(item.price)}</span>
                    <button
                      onClick={() => addItem(item)}
                      className="flex items-center gap-1.5 text-xs font-medium text-text-muted hover:text-accent border border-border-color hover:border-accent px-3 py-1.5 rounded-full transition-all duration-200"
                    >
                      <PlusIcon className="w-3 h-3" /> Add
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
