import { formatPrice } from './formatPrice'

/**
 * Builds the ordered items lines shared by both message types.
 */
function buildItemLines(cartItems) {
  return cartItems
    .map((item) => `  • ${item.name} × ${item.quantity} — ${formatPrice(item.price * item.quantity)}`)
    .join('\n')
}

function calcTotal(cartItems) {
  return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
}

/**
 * FLOW 1 — Quick Food Order (cart only, no reservation details)
 * Used by: CartDrawer "Order via WhatsApp" button
 *
 * @param {Array}  cartItems    - [{ name, price, quantity }]
 * @param {Object} restaurant   - { fullName, whatsappNumber }
 * @param {Object} deliveryInfo - { mode: 'delivery'|'pickup', deliveryFee: number }
 * @returns {string} wa.me URL
 */
export function generateFoodOrderURL(
  cartItems,
  restaurant,
  deliveryInfo = { mode: 'pickup', deliveryFee: 0, address: null }
) {
  const { fullName, whatsappNumber } = restaurant
  const { mode, deliveryFee, address } = deliveryInfo
  const subtotal = calcTotal(cartItems)
  const total = subtotal + deliveryFee
  const orderTypeLabel = mode === 'delivery' ? 'Delivery 🛵' : 'Pickup 🏪'

  const pricingLines =
    deliveryFee > 0
      ? [
          `Subtotal: ${formatPrice(subtotal)}`,
          `Delivery Fee: ${formatPrice(deliveryFee)}`,
          `*Total: ${formatPrice(total)}*`,
        ].join('\n')
      : `*Order Total: ${formatPrice(total)}*`

  // Build address block only for delivery orders with address data
  const addressLines =
    mode === 'delivery' && address
      ? [
          `*Delivery Address*`,
          `👤 Name: ${address.name || '—'}`,
          `📞 Phone: ${address.phone || '—'}`,
          `📍 Address: ${address.addressLine || '—'}`,
          address.landmark ? `🏷️ Landmark: ${address.landmark}` : null,
          `📮 Pincode: ${address.pincode || '—'}`,
        ]
          .filter(Boolean)
          .join('\n')
      : null

  const messageParts = [
    `🍽️ *New Food Order — ${fullName}*`,
    ``,
    `*Order Type: ${orderTypeLabel}*`,
    ``,
    addressLines,
    addressLines ? `` : null,
    `*Ordered Items*`,
    buildItemLines(cartItems),
    ``,
    pricingLines,
    ``,
    `_Please confirm this ${mode} order. Thank you!_`,
  ].filter((line) => line !== null)

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(messageParts.join('\n'))}`
}

/**
 * FLOW 2 — Table Reservation + optional food pre-order
 * Used by: ReservationForm "Confirm via WhatsApp" button
 *
 * @param {Object} reservation - { name, phone, date, time, guests }
 * @param {Array}  cartItems   - [{ name, price, quantity }]
 * @param {Object} restaurant  - { fullName, whatsappNumber }
 * @returns {string} wa.me URL
 */
export function generateReservationURL(reservation, cartItems, restaurant) {
  const { name, phone, date, time, guests } = reservation
  const { fullName, whatsappNumber } = restaurant

  const dateFormatted = date
    ? new Date(date).toLocaleDateString('en-IN', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : 'Not specified'

  const itemsSection =
    cartItems.length > 0
      ? [
          `*Pre-ordered Items*`,
          buildItemLines(cartItems),
          ``,
          `*Order Total: ${formatPrice(calcTotal(cartItems))}*`,
        ].join('\n')
      : `_No items pre-ordered_`

  const message = [
    `🍽️ *New Table Reservation — ${fullName}*`,
    ``,
    `*Customer Details*`,
    `👤 Name: ${name || 'Not provided'}`,
    `📅 Date: ${dateFormatted}`,
    `⏰ Time: ${time || 'Not specified'}`,
    `👥 Guests: ${guests || '1'}`,
    `📞 Phone: ${phone || 'Not provided'}`,
    ``,
    itemsSection,
    ``,
    `_Please confirm this reservation. Thank you!_`,
  ].join('\n')

  return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
}
