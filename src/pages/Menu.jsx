import { useState } from 'react'
import { motion } from 'framer-motion'
import categories from '../data/categories'
import MenuCategory from '../components/menu/MenuCategory'
import { useCart } from '../context/CartContext'
import { CartIcon } from '../icons/icons'

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState(categories[0].id)
  const { totalItems, setIsOpen } = useCart()

  const activeCat = categories.find((c) => c.id === activeCategory)

  return (
    <main className="min-h-screen bg-bg-primary pt-20">
      {/* Hero banner */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={activeCat?.image}
            alt={activeCat?.name}
            className="w-full h-full object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-primary" />
        </div>

        <div className="relative container-custom text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">Explore Our</span>
            <h1 className="section-title mt-2">Full Menu</h1>
            <div className="w-12 h-px bg-accent mx-auto mt-4" />
            <p className="text-text-muted text-sm mt-3 max-w-md mx-auto">
              Authentic South Indian recipes crafted with love and tradition.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-custom">
          {/* Sticky category tabs */}
          <div className="sticky top-20 z-30 bg-bg-primary/95 backdrop-blur-sm py-4 mb-10 border-b border-border-color">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 border ${
                    activeCategory === cat.id
                      ? 'bg-accent text-black border-accent shadow-gold-sm'
                      : 'bg-transparent text-text-muted border-border-color hover:border-accent/40 hover:text-white'
                  }`}
                >
                  <span>{cat.icon}</span>
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          {/* Category description */}
          <motion.div
            key={activeCategory + '-header'}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 space-y-1"
          >
            <h2 className="font-playfair text-2xl font-bold text-white">
              {activeCat?.name}
            </h2>
            <p className="text-text-muted text-sm">{activeCat?.description}</p>
          </motion.div>

          {/* Items */}
          <MenuCategory activeCategory={activeCategory} />
        </div>
      </section>

      {/* Floating cart button (mobile) */}
      {totalItems > 0 && (
        <motion.button
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 z-40 md:hidden flex items-center gap-2 bg-accent text-black font-semibold px-5 py-3 rounded-full shadow-gold"
        >
          <CartIcon className="w-5 h-5" />
          Cart · {totalItems}
        </motion.button>
      )}
    </main>
  )
}
