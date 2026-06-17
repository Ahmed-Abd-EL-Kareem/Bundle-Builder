export default function Stepper({ value, onChange }) {
  return (
    <div
      className={`flex items-center border border-gray-200 rounded w-fit bg-white transition-opacity ${
        value === 0 ? 'opacity-50' : ''
      }`}
    >
      <button
        type="button"
        onClick={() => onChange(Math.max(0, value - 1))}
        disabled={value <= 0}
        className="px-2.5 py-0.5 text-gray-400 text-sm font-semibold hover:bg-gray-50 transition-colors disabled:pointer-events-none cursor-pointer"
        aria-label="Decrease quantity"
      >
        −
      </button>
      <span className="px-1.5 text-xs font-bold text-gray-900 min-w-[20px] text-center select-none">
        {value}
      </span>
      <button
        type="button"
        onClick={() => onChange(value + 1)}
        className="px-2.5 py-0.5 text-wyzePurple text-sm font-bold hover:bg-gray-50 transition-colors cursor-pointer"
        aria-label="Increase quantity"
      >
        +
      </button>
    </div>
  )
}
