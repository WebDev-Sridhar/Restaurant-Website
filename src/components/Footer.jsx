import { Link } from 'react-router-dom'
import { PhoneIcon, LocationIcon, EmailIcon, InstagramIcon, FacebookIcon } from '../icons/icons'
import restaurantData from '../data/restaurantData'

const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'Menu', path: '/menu' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Reservation', path: '/reservation' },
  { label: 'Contact', path: '/contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-bg-secondary border-t border-border-color">
      <div className="container-custom py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <div>
              <p className="font-playfair text-3xl font-bold text-white">SIRAGUGAL</p>
              <p className="text-xs tracking-[0.3em] text-text-muted uppercase mt-1">Restaurant</p>
            </div>
            <p className="text-text-muted text-sm leading-relaxed max-w-xs">
              {restaurantData.about.short}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={restaurantData.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-border-color text-text-muted hover:text-accent hover:border-accent transition-colors duration-300"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href={restaurantData.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-full border border-border-color text-text-muted hover:text-accent hover:border-accent transition-colors duration-300"
                aria-label="Facebook"
              >
                <FacebookIcon className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="space-y-4">
            <h4 className="section-label">Quick Links</h4>
            <div className="w-8 h-px bg-accent" />
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-text-muted hover:text-accent text-sm transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="section-label">Find Us</h4>
            <div className="w-8 h-px bg-accent" />
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <LocationIcon className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" />
                <span className="text-text-muted text-sm leading-relaxed">
                  {restaurantData.address.full}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <PhoneIcon className="w-4 h-4 text-accent flex-shrink-0" />
                <a
                  href={`tel:${restaurantData.phone}`}
                  className="text-text-muted text-sm hover:text-accent transition-colors"
                >
                  {restaurantData.phone}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <EmailIcon className="w-4 h-4 text-accent flex-shrink-0" />
                <a
                  href={`mailto:${restaurantData.email}`}
                  className="text-text-muted text-sm hover:text-accent transition-colors"
                >
                  {restaurantData.email}
                </a>
              </li>
            </ul>
            <div className="pt-2 space-y-1">
              {restaurantData.hours.map((h, i) => (
                <p key={i} className="text-xs text-text-muted">
                  <span className="text-white">{h.days}:</span> {h.time}
                </p>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div className="border-t border-border-color">
        <div className="container-custom py-5 flex flex-col md:flex-row items-center justify-between gap-2">
          <p className="text-text-muted text-xs">
            © {year} Siragugal Restaurant. All rights reserved.
          </p>
          <p className="text-text-muted text-xs">
            Crafted with passion in Chennai
          </p>
        </div>
      </div>
    </footer>
  )
}
