import { useDelivery } from '../../context/DeliveryContext'

export default function DeliveryToggle() {
  const { mode, setMode } = useDelivery()

  return (
    <div className="flex items-center bg-surface rounded-xl p-1 border border-border-color">
      {['delivery', 'pickup'].map((option) => {
        const isActive = mode === option
        return (
          <button
            key={option}
            onClick={() => setMode(option)}
            className={`relative flex-1 py-2 text-xs font-semibold capitalize tracking-wide rounded-lg transition-all duration-300 ${
              isActive
                ? 'bg-accent text-black'
                : 'bg-transparent text-[#b5b5b5]'
            }`}
          >
            {option === 'delivery' ? '🛵 Delivery' : '🏪 Pickup'}
          </button>
        )
      })}
    </div>
  )
}
