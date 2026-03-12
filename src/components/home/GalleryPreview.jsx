import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import galleryData from '../../data/galleryData'
import { ArrowRightIcon } from '../../icons/icons'

const PREVIEW = galleryData.slice(0, 5)

export default function GalleryPreview() {
  return (
    <section className="py-24 bg-bg-secondary relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border-color to-transparent" />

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
            <span className="section-label">Visual Journey</span>
            <h2 className="section-title">A Glimpse Inside</h2>
            <div className="w-12 h-px bg-accent" />
          </div>
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-accent text-sm font-semibold hover:gap-4 transition-all duration-300 group self-start md:self-auto"
          >
            Full Gallery <ArrowRightIcon className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Bento grid */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-3 h-[500px]"
        >
          {/* Large item — left */}
          <div className="col-span-2 row-span-2 group relative rounded-2xl overflow-hidden">
            <img
              src={PREVIEW[0].image}
              alt={PREVIEW[0].caption}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
            <div className="absolute bottom-4 left-4 opacity-0 group-hover:opacity-100 transition-opacity duration-400">
              <p className="text-white font-semibold text-sm">{PREVIEW[0].caption}</p>
            </div>
          </div>

          {/* 4 smaller items — right */}
          {PREVIEW.slice(1).map((item, i) => (
            <div key={item.id} className="group relative rounded-xl overflow-hidden">
              <img
                src={item.image}
                alt={item.caption}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-400 flex items-end p-3">
                <p className="text-white text-xs font-medium">{item.caption}</p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
