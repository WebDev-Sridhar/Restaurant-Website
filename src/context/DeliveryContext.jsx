import { createContext, useContext, useState, useCallback, useRef } from 'react'
import { haversineDistance } from '../utils/distanceCalculator'
import restaurantData from '../data/restaurantData'

const DELIVERY_FEE = 40
const MAX_RADIUS_KM = 5

// status values: null | 'checking' | 'available' | 'unavailable' | 'denied'
const DeliveryContext = createContext(null)

export function DeliveryProvider({ children }) {
  const [mode, setModeRaw] = useState('delivery')
  const [status, setStatus] = useState(null)
  const [distance, setDistance] = useState(null)
  const [address, setAddressState] = useState({
    name: '', phone: '', addressLine: '', landmark: '', pincode: '',
  })

  const updateAddress = (field, value) =>
    setAddressState((prev) => ({ ...prev, [field]: value }))

  // Each call to checkLocation gets a new ID. Callbacks with a stale ID are
  // discarded, preventing async geolocation results from updating state after
  // the user has already switched to Pickup (which would cause a re-render
  // during the CartDrawer exit animation and leave the backdrop stuck in DOM).
  const callIdRef = useRef(0)

  const checkLocation = useCallback(() => {
    if (!navigator.geolocation) {
      setStatus('unavailable')
      setModeRaw('pickup')
      return
    }

    const thisCall = ++callIdRef.current
    setStatus('checking')

    navigator.geolocation.getCurrentPosition(
      ({ coords }) => {
        if (thisCall !== callIdRef.current) return // stale — discard

        const km = haversineDistance(
          coords.latitude,
          coords.longitude,
          restaurantData.coordinates.lat,
          restaurantData.coordinates.lng
        )
        setDistance(km)

        if (km <= MAX_RADIUS_KM) {
          setStatus('available')
        } else {
          setStatus('unavailable')
          setModeRaw('pickup')
        }
      },
      () => {
        if (thisCall !== callIdRef.current) return // stale — discard
        setStatus('denied')
        setModeRaw('pickup')
      },
      { timeout: 8000 }
    )
  }, [])

  const setMode = (newMode) => {
    setModeRaw(newMode)
    if (newMode === 'delivery') {
      checkLocation()
    } else {
      // Invalidate any in-flight geolocation request, then reset UI state
      callIdRef.current++
      setStatus(null)
      setDistance(null)
    }
  }

  // Fee is only applied when delivery is confirmed available
  const deliveryFee = mode === 'delivery' && status === 'available' ? DELIVERY_FEE : 0

  return (
    <DeliveryContext.Provider
      value={{ mode, setMode, status, distance, deliveryFee, DELIVERY_FEE, MAX_RADIUS_KM, address, updateAddress }}
    >
      {children}
    </DeliveryContext.Provider>
  )
}

export function useDelivery() {
  const ctx = useContext(DeliveryContext)
  if (!ctx) throw new Error('useDelivery must be used inside DeliveryProvider')
  return ctx
}
