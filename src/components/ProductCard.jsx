import { useState } from 'react'
import { useBundle } from '../context/BundleContext'
import VariantSelector from './VariantSelector'
import Stepper from './Stepper'

export default function ProductCard({ product }) {
  const { selections, updateSelection } = useBundle()

  const [selectedVariant, setSelectedVariant] = useState(() => {
    if (!product.variants) return null
    // Try to find if a variant is already selected in selections
    const selectedVariantKey = product.variants.find((variant) =>
      Object.keys(selections).includes(`${product.id}-${variant.name}`)
    )
    return selectedVariantKey?.name || product.variants[0].name
  })

  // Get the selection key (with or without variant)
  const selectionKey = selectedVariant
    ? `${product.id}-${selectedVariant}`
    : product.id

  // Find the current selection for this product/variant combo
  const currentSelection = selections[selectionKey]
  const quantity = currentSelection?.quantity || 0

  // Get total quantity for this product across all variants
  const totalQuantity = Object.values(selections).reduce((sum, sel) => {
    return sel.productId === product.id ? sum + sel.quantity : sum
  }, 0)

  const isSelected = totalQuantity > 0

  const handleVariantChange = (variantName) => {
    setSelectedVariant(variantName)
    // If already selected, we want to migrate the quantity to the new variant
    if (quantity > 0) {
      updateSelection(product.id, 0, selectedVariant) // remove old variant
      updateSelection(product.id, quantity, variantName) // add to new variant
    }
  }

  const handleQuantityChange = (newQuantity) => {
    updateSelection(product.id, newQuantity, selectedVariant)
  }

  const currentVariantObj = product.variants?.find((v) => v.name === selectedVariant)
  const cardImage = currentVariantObj?.image || product.image

  return (
    <div
      className={`rounded-wyze border-2 p-3.5 items-center flex flex-col xl:flex-row relative w-full h-full transition-all gap-4 ${
        isSelected
          ? 'border-wyzePurple bg-white'
          : 'border-gray-200 bg-white hover:border-gray-300'
      }`}
      data-purpose="product-card"
    >
      {/* Badge */}
      {product.badge && (
        <span className="absolute top-2 left-2 bg-wyzePurple text-white text-xxs px-2 py-1 rounded font-bold z-10">
          {product.badge}
        </span>
      )}

      {/* Left Column (Image) */}
      <div className="h-35 w-full lg:w-36 lg:h-36 flex items-center justify-center bg-white rounded flex-shrink-0">
        <img
          src={cardImage}
          alt={product.name}
          className="max-h-full object-contain select-none"
        />
      </div>

      {/* Right Column (Content) */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <h3 className="font-bold text-sm text-gray-900 leading-snug">{product.name}</h3>
          <p className="text-xs text-gray-500 mt-1 mb-3 leading-tight">
            {product.description}{' '}
            {product.learnMore && (
              <a
                className="text-wyzePurple underline font-semibold hover:opacity-80 transition-opacity"
                href="#"
                onClick={(e) => e.preventDefault()}
              >
                {product.learnMore}
              </a>
            )}
          </p>

          {/* Variant Selector */}
          {product.variants && (
            <VariantSelector
              variants={product.variants}
              selectedVariant={selectedVariant}
              onSelect={handleVariantChange}
            />
          )}
        </div>

        {/* Footer (Stepper & Price) */}
        <div className="mt-auto flex items-center justify-between pt-2 border-t border-gray-50">
          <Stepper value={quantity} onChange={handleQuantityChange} />
          <div className="text-right">
            {product.compareAtPrice && (
              <span className="block text-gray-400 line-through text-xxs leading-none mb-0.5">
                ${product.compareAtPrice.toFixed(2)}
              </span>
            )}
            <span className="block text-sm font-bold text-gray-900 leading-none">
              {product.price === 0 ? 'Free' : `$${product.price.toFixed(2)}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
