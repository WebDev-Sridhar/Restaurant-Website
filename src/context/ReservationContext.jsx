import { createContext, useContext, useState } from 'react'

const ReservationContext = createContext(null)

export function ReservationProvider({ children }) {
  const [reservation, setReservation] = useState({
    name: '',
    phone: '',
    date: '',
    time: '',
    guests: '2',
  })

  const updateField = (field, value) =>
    setReservation((prev) => ({ ...prev, [field]: value }))

  const resetReservation = () =>
    setReservation({ name: '', phone: '', date: '', time: '', guests: '2' })

  return (
    <ReservationContext.Provider value={{ reservation, updateField, resetReservation }}>
      {children}
    </ReservationContext.Provider>
  )
}

export function useReservation() {
  const ctx = useContext(ReservationContext)
  if (!ctx) throw new Error('useReservation must be used inside ReservationProvider')
  return ctx
}
