import { useState } from 'react'
import { motion } from 'framer-motion'
import galleryData from '../../data/galleryData'

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 40, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] },
  },
}

// Both values must include the base (non-prefixed) class so the grid
// never falls back to the browser default span of 1.
const colSpanClass = {
  1: 'col-span-1',
  2: 'col-span-2',
}

const rowSpanClass = {
  1: 'row-span-1',
  2: 'row-span-2',
}

const FILTERS = ['all', 'food', 'interior']

export default function GalleryGrid() {
  const [active, setActive] = useState('all')

  const filtered =
    active === 'all'
      ? galleryData
      : galleryData.filter((item) => item.category === active)

  return (
    <div className="space-y-10">
      {/* Filter pills */}
      <div className="flex justify-center gap-3">
        {FILTERS.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-5 py-2 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 border ${
              active === cat
                ? 'bg-accent text-black border-accent shadow-lg shadow-accent/20'
                : 'bg-transparent text-text-muted border-border-color hover:border-accent/50 hover:text-accent'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/*
        key={active} forces a full re-mount whenever the filter changes.
        This guarantees:
          • Every item starts from `hidden` and animates to `visible` — no
            stale opacity-0 items from a previous whileInView cycle.
          • The grid is always freshly laid out — no collapsed rows from
            layout-animation conflicts.
        animate="visible" (not whileInView) so the animation fires
        unconditionally on mount, not only when entering the viewport.
      */}
      <motion.div
        key={active}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-2 md:grid-cols-4 auto-rows-[180px] md:auto-rows-[200px] gap-3"
      >
        {filtered.map((item) => (
          <motion.div
            key={item.id}
            variants={itemVariants}
            className={`group relative overflow-hidden rounded-2xl cursor-pointer ${colSpanClass[item.colSpan]} ${rowSpanClass[item.rowSpan]}`}
          >
            <img
              src={item.image}
              alt={item.caption}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
            />

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            {/* Ring glow */}
            <div className="absolute inset-0 rounded-2xl ring-1 ring-white/[0.06] group-hover:ring-accent/30 group-hover:shadow-xl group-hover:shadow-accent/10 transition-all duration-500" />

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
              <p className="text-white text-sm font-semibold tracking-wide">{item.caption}</p>
              <p className="text-accent/80 text-[11px] capitalize mt-0.5 tracking-wider">{item.category}</p>
            </div>

            {/* Gold corner accents */}
            <div className="absolute top-3 left-3 w-0 h-0 border-l-[2px] border-t-[2px] border-accent rounded-tl-md opacity-0 group-hover:w-6 group-hover:h-6 group-hover:opacity-100 transition-all duration-500" />
            <div className="absolute bottom-3 right-3 w-0 h-0 border-r-[2px] border-b-[2px] border-accent rounded-br-md opacity-0 group-hover:w-6 group-hover:h-6 group-hover:opacity-100 transition-all duration-500" />
          </motion.div>
        ))}
      </motion.div>
    </div>
  )
}
