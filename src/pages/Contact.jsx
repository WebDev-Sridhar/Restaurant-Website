import { motion } from 'framer-motion'
import { PhoneIcon, LocationIcon, ClockIcon, EmailIcon, WhatsAppIcon } from '../icons/icons'
import restaurantData from '../data/restaurantData'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}
const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: 'easeOut' } },
}

export default function Contact() {
  const whatsappHref = `https://wa.me/${restaurantData.whatsappNumber}`

  return (
    <main className="min-h-screen bg-bg-primary pt-20">
      {/* Hero */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=600&q=85"
            alt="Contact"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/80" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent to-bg-primary" />
        </div>

        <div className="relative container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <span className="section-label">We'd Love to Hear From You</span>
            <h1 className="section-title mt-2">Get in Touch</h1>
            <div className="w-12 h-px bg-accent mx-auto mt-4" />
          </motion.div>
        </div>
      </section>

      <section className="pb-24">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Left — Contact info */}
            <motion.div
              variants={container}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-6"
            >
              <motion.div variants={fadeUp} className="space-y-2">
                <h2 className="font-playfair text-2xl font-bold text-white">Contact Details</h2>
                <div className="w-10 h-px bg-accent" />
              </motion.div>

              {/* Info cards */}
              {[
                {
                  icon: LocationIcon,
                  title: 'Our Location',
                  content: restaurantData.address.full,
                  link: `https://maps.google.com/?q=${encodeURIComponent(restaurantData.address.full)}`,
                  linkLabel: 'Get Directions',
                },
                {
                  icon: PhoneIcon,
                  title: 'Phone',
                  content: restaurantData.phone,
                  link: `tel:${restaurantData.phone}`,
                  linkLabel: 'Call Now',
                },
                {
                  icon: EmailIcon,
                  title: 'Email',
                  content: restaurantData.email,
                  link: `mailto:${restaurantData.email}`,
                  linkLabel: 'Send Email',
                },
                {
                  icon: ClockIcon,
                  title: 'Opening Hours',
                  content: restaurantData.hours.map((h) => `${h.days}: ${h.time}`).join('\n'),
                  link: null,
                },
              ].map((card) => (
                <motion.div
                  key={card.title}
                  variants={fadeUp}
                  className="card-surface p-5 flex items-start gap-4 hover:border-accent/20 transition-colors duration-300"
                >
                  <div className="w-10 h-10 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <card.icon className="w-4 h-4 text-accent" />
                  </div>
                  <div className="space-y-1">
                    <p className="text-white text-sm font-semibold">{card.title}</p>
                    {card.content.split('\n').map((line, i) => (
                      <p key={i} className="text-text-muted text-xs leading-relaxed">{line}</p>
                    ))}
                    {card.link && (
                      <a
                        href={card.link}
                        target={card.link.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-accent text-xs hover:underline mt-1"
                      >
                        {card.linkLabel} →
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* WhatsApp CTA */}
              <motion.a
                variants={fadeUp}
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 bg-green-700/20 border border-green-700/30 rounded-xl p-4 hover:bg-green-700/30 transition-colors duration-300"
              >
                <WhatsAppIcon className="w-8 h-8 text-green-400 flex-shrink-0" />
                <div>
                  <p className="text-white text-sm font-semibold">Chat on WhatsApp</p>
                  <p className="text-text-muted text-xs">Quick replies · Usually responds within 15 min</p>
                </div>
              </motion.a>
            </motion.div>

            {/* Right — Google Map */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <h2 className="font-playfair text-2xl font-bold text-white">Find Us on the Map</h2>
              <div className="w-10 h-px bg-accent" />

              <div className="rounded-2xl overflow-hidden border border-border-color h-[420px] lg:h-full min-h-[420px]">
                <iframe
                  title="Siragugal Restaurant Location"
                  src={restaurantData.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
