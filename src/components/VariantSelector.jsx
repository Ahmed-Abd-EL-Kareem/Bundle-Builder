export default function VariantSelector({
  variants,
  selectedVariant,
  onSelect,
}) {
  return (
    <div className="flex flex-wrap gap-1.5 mb-4">
      {variants.map((variant) => {
        const isSelected = selectedVariant === variant.name

        return (
          <button
            key={variant.name}
            type="button"
            onClick={() => onSelect(variant.name)}
            className={`text-xxs px-2.5 py-1.5 rounded border flex items-center gap-2 transition-colors cursor-pointer w-fit select-none ${
              isSelected
                ? 'border-gray-300 bg-gray-50 font-bold text-gray-800'
                : 'border-gray-100 bg-white hover:border-gray-200 text-gray-600'
            }`}
          >
            {variant.image ? (
              <img
                src={variant.image}
                alt={variant.name}
                className="w-4.5 h-4.5 rounded-full object-cover border border-gray-200 flex-shrink-0"
              />
            ) : variant.color ? (
              <span
                className={`w-2 h-2 rounded-full flex-shrink-0 ${
                  variant.color.toUpperCase() === '#FFFFFF' ? 'border border-gray-300' : ''
                }`}
                style={{ backgroundColor: variant.color }}
              />
            ) : null}
            <span>{variant.name}</span>
          </button>
        )
      })}
    </div>
  )
}
