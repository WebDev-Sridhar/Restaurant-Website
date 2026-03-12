import { motion, AnimatePresence } from 'framer-motion'
import MenuItemCard from './MenuItemCard'
import menuItems from '../../data/menuItems'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}
const fadeUp = {
  hidden: { y: 24, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function MenuCategory({ activeCategory }) {
  const filtered = menuItems.filter((item) => item.categoryId === activeCategory)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={activeCategory}
        variants={container}
        initial="hidden"
        animate="visible"
        exit={{ opacity: 0, y: -10, transition: { duration: 0.2 } }}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {filtered.map((item) => (
          <motion.div key={item.id} variants={fadeUp}>
            <MenuItemCard item={item} />
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  )
}
