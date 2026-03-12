import { motion } from 'framer-motion'
import GalleryGrid from '../components/gallery/GalleryGrid'

export default function Gallery() {
  return (
    <main className="min-h-screen bg-bg-primary pt-20">
      {/* Header */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1400&q=80"
            alt="Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 to-bg-primary" />
        </div>

        <div className="relative container-custom text-center space-y-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">Moments We Cherish</span>
            <h1 className="section-title mt-2">Our Gallery</h1>
            <div className="w-12 h-px bg-accent mx-auto mt-4" />
            <p className="text-text-muted text-sm mt-3 max-w-md mx-auto">
              A visual journey through our food, ambiance, and the stories that
              unfold at every table.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pb-24">
        <div className="container-custom">
          <GalleryGrid />
        </div>
      </section>
    </main>
  )
}
