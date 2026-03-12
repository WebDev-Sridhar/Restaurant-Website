import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../utils/formatPrice'
import featuredItems from '../../data/featuredItems'
import menuItems from '../../data/menuItems'
import { PlusIcon, ArrowRightIcon } from '../../icons/icons'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}
const fadeUp = {
  hidden: { y: 50, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.65, ease: 'easeOut' } },
}

export default function FeaturedDishes() {
  const { addItem } = useCart()

  const handleAdd = (featured) => {
    const menuItem = menuItems.find((m) => m.id === featured.menuItemId)
    if (menuItem) addItem(menuItem)
  }

  return (
    <section className="py-12 bg-bg-primary relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-accent/20 to-transparent" />

      <div className="container-custom">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 space-y-3"
        >
          <span className="section-label">Our Pride</span>
          <h2 className="section-title">Signature Dishes</h2>
          <div className="w-16 h-px bg-accent mx-auto" />
          <p className="text-text-muted max-w-md mx-auto text-sm leading-relaxed">
            Handpicked by our chefs — dishes that have stood the test of time and
            earned a permanent place in our guests' hearts.
          </p>
        </motion.div>

        {/* Featured cards — asymmetric layout */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:grid-rows-[repeat(2,200px)] gap-4"
        >
          {featuredItems.map((item, index) => (
            <motion.div
              key={item.id}
              variants={fadeUp}
              className={`group relative rounded-2xl overflow-hidden bg-surface border border-border-color cursor-pointer ${
                index === 0 ? 'md:row-span-2' : ''
              }`}
            >
              {/* Image */}
              <div
                className="relative overflow-hidden h-full"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/100 via-black/40 to-transparent" />

                {/* Badge */}
                <div className="absolute top-4 left-4">
                  <span className="bg-accent text-black text-[10px] font-bold tracking-wider px-3 py-1 rounded-full">
                    {item.badge}
                  </span>
                </div>

                {/* Add button */}
                <button
                  onClick={() => handleAdd(item)}
                  className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-300 hover:bg-accent hover:border-accent hover:text-black"
                  aria-label={`Add ${item.name} to cart`}
                >
                  <PlusIcon className="w-4 h-4" />
                </button>

                {/* Content overlay */}
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <p className="text-accent text-xs font-semibold tracking-wider uppercase mb-1">
                    {item.tagline}
                  </p>
                  <h3 className="font-playfair text-white font-bold text-xl leading-tight mb-1">
                    {item.name}
                  </h3>
                  {index === 0 && (
                    <p className="text-text-muted text-sm leading-relaxed mb-3 line-clamp-2">
                      {item.description}
                    </p>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-accent font-semibold text-lg font-playfair">
                      {formatPrice(item.price)}
                    </span>
                    {index !== 0 && (
                      <button
                        onClick={() => handleAdd(item)}
                        className="text-xs text-text-muted hover:text-accent transition-colors flex items-center gap-1"
                      >
                        Add to cart <PlusIcon className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-center mt-6"
        >
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 text-accent hover:gap-4 transition-all duration-300 text-sm font-semibold tracking-wide group"
          >
            View Full Menu <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
