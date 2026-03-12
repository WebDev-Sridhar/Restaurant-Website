import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useCart } from '../../context/CartContext'
import { useDelivery } from '../../context/DeliveryContext'
import { generateFoodOrderURL } from '../../utils/whatsappOrder'
import { formatPrice } from '../../utils/formatPrice'
import CartItem from './CartItem'
import DeliveryToggle from './DeliveryToggle'
import DeliveryStatus from './DeliveryStatus'
import DeliveryAddressForm from './DeliveryAddressForm'
import { CloseIcon, WhatsAppIcon, CartIcon } from '../../icons/icons'
import restaurantData from '../../data/restaurantData'

export default function CartDrawer() {
  const { items, isOpen, setIsOpen, totalItems, totalPrice, clearCart } = useCart()
  const { mode, deliveryFee, address } = useDelivery()

  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia('(min-width: 768px)').matches)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const handler = (e) => setIsDesktop(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  const [addressError, setAddressError] = useState(false)

  const grandTotal = totalPrice + deliveryFee

  const isAddressComplete = () => {
    if (mode !== 'delivery') return true
    return address.name?.trim() && address.phone?.trim() && address.addressLine?.trim() && address.pincode?.trim()
  }

  const handleWhatsApp = () => {
    if (!isAddressComplete()) {
      setAddressError(true)
      setTimeout(() => setAddressError(false), 4000)
      return
    }
    setAddressError(false)
    const url = generateFoodOrderURL(items, restaurantData, { mode, deliveryFee, address })
    window.open(url, '_blank')
  }

  const PriceFooter = ({ className = '' }) => (
    <div className={`space-y-3 ${className}`}>
      <div className="space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span className="text-text-muted">Subtotal</span>
          <span className="text-white">{formatPrice(totalPrice)}</span>
        </div>

        <AnimatePresence>
          {deliveryFee > 0 && (
            <motion.div
              key="delivery-fee"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-between text-sm overflow-hidden"
            >
              <span className="text-text-muted">Delivery Fee</span>
              <span className="text-white">{formatPrice(deliveryFee)}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="flex items-center justify-between pt-1 border-t border-border-color">
          <span className="text-text-muted text-sm font-medium">Total</span>
          <span className="font-playfair text-white font-semibold text-lg">
            {formatPrice(grandTotal)}
          </span>
        </div>
      </div>

      {addressError && (
        <p className="text-red-400 text-xs text-center -mb-1">
          Please fill in your delivery address before placing the order.
        </p>
      )}

      <button
        onClick={handleWhatsApp}
        className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors duration-300 text-sm"
      >
        <WhatsAppIcon className="w-5 h-5" />
        {mode === 'delivery' ? 'Order Delivery via WhatsApp' : 'Order Pickup via WhatsApp'}
      </button>

      <Link
        to="/reservation"
        onClick={() => setIsOpen(false)}
        className="w-full btn-primary justify-center text-xs py-2.5"
      >
        Book a Table + Pre-order
      </Link>

      <button
        onClick={clearCart}
        className="w-full text-text-muted text-xs hover:text-red-400 transition-colors duration-200 text-center py-1"
      >
        Clear cart
      </button>
    </div>
  )

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.4, ease: 'easeOut' }}
            style={isDesktop ? {
              maxWidth: mode === 'delivery' ? '45vw' : '448px',
              transition: 'max-width 0.35s ease-in-out',
            } : undefined}
            className="fixed right-0 top-0 bottom-0 z-50 w-full bg-bg-secondary border-l border-border-color flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 md:px-8 py-4 md:py-5 border-b border-border-color flex-shrink-0">
              <div>
                <p className="font-playfair text-lg md:text-xl font-semibold text-white">Your Cart</p>
                <p className="text-text-muted text-xs mt-0.5 md:mt-1">
                  {totalItems} item{totalItems !== 1 ? 's' : ''}
                </p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full text-text-muted hover:text-white hover:bg-surface transition-colors duration-200"
              >
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>

            {/* ── MOBILE layout (< md): single scrollable column ───────── */}
            <div className="md:hidden flex-1 overflow-y-auto">
              {/* Delivery toggle */}

              <div className="px-4 py-3 space-y-2 border-b border-border-color">
                  <h3 className="text-white text-xs font-semibold tracking-wider uppercase ">
                  Order Type
                </h3>
              
                <span className="text-text-muted text-[11px]">Click 'delivery' to check delivery availability</span>
                <DeliveryToggle />
                <DeliveryStatus />
                <span className="block text-accent text-[11px] pt-1">
                  ⚠️ Don't refresh the page until you place your order.
                </span>
              </div>

              {/* Items / empty state */}
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4 text-center px-4">
                  <CartIcon className="w-12 h-12 text-border-color" />
                  <p className="text-text-muted text-sm">Your cart is empty</p>
                  <Link
                    to="/menu"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary text-xs py-2.5 px-5"
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <div className="px-4 py-3">
                  <AnimatePresence>
                    {items.map((item) => (
                      <CartItem key={item.id} item={item} />
                    ))}
                  </AnimatePresence>
                  <DeliveryAddressForm />
                  {/* Footer inline — scrolls with content */}
                  <div className="border-t border-border-color pt-4 mt-4 pb-6">
                    <PriceFooter />
                  </div>
                </div>
              )}
            </div>

            {/* ── DESKTOP layout (md+): two-column ─────────────────────── */}
            <div className="hidden md:block flex-shrink-0 px-8 py-3 space-y-2 border-b border-border-color">
                  <h3 className="text-white text-xs font-semibold tracking-wider uppercase ">
                  Order Type
                </h3>
              <span className="text-text-muted text-[11px]">Click 'delivery' to check delivery availability</span>
              <DeliveryToggle />
              <DeliveryStatus />
              <span className="block text-accent text-[11px] pt-1">
                ⚠️ Don't refresh the page until you place your order.
              </span>
            </div>

            <div className="hidden md:flex flex-1 overflow-hidden">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center w-full gap-5 text-center px-8">
                  <CartIcon className="w-16 h-16 text-border-color" />
                  <div>
                    <p className="text-text-muted text-sm">Your cart is empty</p>
                    <p className="text-text-muted text-xs mt-1">Browse our menu and add dishes you love</p>
                  </div>
                  <Link
                    to="/menu"
                    onClick={() => setIsOpen(false)}
                    className="btn-primary text-xs py-2.5 px-6"
                  >
                    Browse Menu
                  </Link>
                </div>
              ) : (
                <div className={`grid w-full ${mode === 'delivery' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {/* Left — items */}
                  <div className={`px-8 py-5 overflow-y-auto ${mode === 'delivery' ? 'border-r border-border-color' : ''}`}>
                    <h3 className="text-white text-xs font-semibold tracking-wider uppercase mb-4">
                      Order Items
                    </h3>
                    <AnimatePresence>
                      {items.map((item) => (
                        <CartItem key={item.id} item={item} />
                      ))}
                    </AnimatePresence>
                  </div>

                  {/* Right — address (delivery only) */}
                  {mode === 'delivery' && (
                    <div className="px-8 pb-5 overflow-y-auto space-y-5">
                      <DeliveryAddressForm />
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Desktop footer — sticky */}
            {items.length > 0 && (
              <div className="hidden md:block border-t border-border-color px-8 py-5 flex-shrink-0">
                <div className={`grid gap-6 items-end ${mode === 'delivery' ? 'grid-cols-2' : 'grid-cols-1'}`}>
                  {/* Price summary */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-muted">Subtotal</span>
                      <span className="text-white">{formatPrice(totalPrice)}</span>
                    </div>
                    <AnimatePresence>
                      {deliveryFee > 0 && (
                        <motion.div
                          key="delivery-fee"
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="flex items-center justify-between text-sm overflow-hidden"
                        >
                          <span className="text-text-muted">Delivery Fee</span>
                          <span className="text-white">{formatPrice(deliveryFee)}</span>
                        </motion.div>
                      )}
                    </AnimatePresence>
                    <div className="flex items-center justify-between pt-2 border-t border-border-color">
                      <span className="text-text-muted text-sm font-medium">Total</span>
                      <span className="font-playfair text-white font-semibold text-xl">
                        {formatPrice(grandTotal)}
                      </span>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="space-y-2">
                    {addressError && (
                      <p className="text-red-400 text-xs text-center">
                        Please fill in your delivery address before placing the order.
                      </p>
                    )}
                    <button
                      onClick={handleWhatsApp}
                      className="w-full flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-xl transition-colors duration-300 text-sm"
                    >
                      <WhatsAppIcon className="w-5 h-5" />
                      {mode === 'delivery' ? 'Order Delivery via WhatsApp' : 'Order Pickup via WhatsApp'}
                    </button>
                    <Link
                      to="/reservation"
                      onClick={() => setIsOpen(false)}
                      className="w-full btn-primary justify-center text-xs py-2.5"
                    >
                      Book a Table + Pre-order
                    </Link>
                    <button
                      onClick={clearCart}
                      className="w-full text-text-muted text-xs hover:text-red-400 transition-colors duration-200 text-center py-1"
                    >
                      Clear cart
                    </button>
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
