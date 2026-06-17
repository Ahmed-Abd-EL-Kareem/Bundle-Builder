import { useBundle } from '../context/BundleContext'
import Stepper from './Stepper'

export default function ReviewPanel() {
  const {
    selections,
    products,
    updateSelection,
    handleSave,
    saveMessage,
  } = useBundle()

  // Helper to find product by id
  const findProduct = (productId) =>
    products.find((p) => p.id === productId)

  // Group selections by category
  const groupedSelections = {}
  Object.entries(selections).forEach(([key, selection]) => {
    const product = findProduct(selection.productId)
    if (!product) return

    const category = product.category
    if (!groupedSelections[category]) {
      groupedSelections[category] = []
    }
    groupedSelections[category].push({
      ...selection,
      key,
      product,
    })
  })

  // Category labels
  const categoryLabels = {
    cameras: 'CAMERAS',
    sensors: 'SENSORS',
    accessories: 'ACCESSORIES',
    plan: 'PLAN',
  }

  // Calculate totals
  const subtotal = Object.entries(selections).reduce((sum, [, selection]) => {
    const product = findProduct(selection.productId)
    return sum + (product?.price || 0) * selection.quantity
  }, 0)

  const compareAtSubtotal = Object.entries(selections).reduce(
    (sum, [, selection]) => {
      const product = findProduct(selection.productId)
      const price =
        product?.compareAtPrice !== undefined && product?.compareAtPrice !== null
          ? product.compareAtPrice
          : product?.price || 0
      return sum + price * selection.quantity
    },
    0
  )

  const savings = compareAtSubtotal - subtotal
  const shippingCost = subtotal > 0 ? 0 : 0 // Free shipping in design mockup
  const total = subtotal + shippingCost
  const installment = (total * 0.102).toFixed(2) // Simulates design installment calculation

  const handleQuantityChange = (selectionKey, newQuantity) => {
    const selection = selections[selectionKey]
    if (selection) {
      updateSelection(selection.productId, newQuantity, selection.variant)
    }
  }

  const categoryOrder = ['cameras', 'sensors', 'accessories', 'plan']
  const hasItems = Object.keys(selections).length > 0

  return (
    <div className="sticky top-6 rounded-wyze bg-wyzeLightBlue p-6 flex flex-col justify-between h-fit select-none">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-1">
          Your security system
        </h2>
        <p className="text-gray-500 text-xs mb-6 leading-tight">
          Review your personalized protection system designed to keep what matters most safe.
        </p>

        {/* Items List */}
        <div className="space-y-6 mb-6">
          {categoryOrder.map((category) => {
            const items = groupedSelections[category]
            if (!items || items.length === 0) return null

            return (
              <div key={category} className="space-y-3" data-purpose="item-group">
                <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                  {categoryLabels[category]}
                </h4>
                <div className="space-y-3">
                  {items.map((item) => {
                    const itemTotal = item.product.price * item.quantity
                    const itemCompareTotal =
                      (item.product.compareAtPrice || item.product.price) *
                      item.quantity
                    const hasItemSavings = itemCompareTotal > itemTotal

                    return (
                      <div
                        key={item.key}
                        className="flex items-start gap-3 text-sm py-1"
                      >
                        {/* Image Container */}
                        <div className="w-10 h-10 bg-white rounded border border-gray-100 flex items-center justify-center p-1 flex-shrink-0">
                          <img
                            src={item.product.image}
                            alt={item.product.name}
                            className="max-h-full object-contain select-none"
                          />
                        </div>

                        {/* Content Area: self-responsive flex-wrap */}
                        <div className="flex-1 min-w-0 flex flex-wrap items-center justify-between gap-y-2 gap-x-3">
                          {/* Title & Variant Info */}
                          <div className="min-w-[110px] flex-1">
                            <span className="font-semibold text-gray-900 block leading-tight">
                              {item.product.name}
                            </span>
                            {item.variant && (
                              <span className="text-[10px] text-gray-500 block mt-0.5">
                                {item.variant}
                              </span>
                            )}
                          </div>

                          {/* Controls (Stepper & Price) */}
                          <div className="flex items-center gap-3 flex-shrink-0">
                            <Stepper
                              value={item.quantity}
                              onChange={(newQty) =>
                                handleQuantityChange(item.key, newQty)
                              }
                            />
                            <div className="w-16 text-right flex-shrink-0">
                              {hasItemSavings && (
                                <span className="text-gray-400 line-through text-xxs block leading-none mb-0.5">
                                  ${itemCompareTotal.toFixed(2)}
                                </span>
                              )}
                              <span className="font-bold text-wyzePurple block leading-none">
                                {itemTotal === 0 ? 'Free' : `$${itemTotal.toFixed(2)}`}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </div>

        {/* Shipping Row */}
        {hasItems && (
          <div className="pt-4 border-t border-gray-200 flex justify-between items-center text-sm mb-6">
            <div className="flex items-center gap-3">
              {/* Shipping Truck SVG */}
              <svg
                className="w-6 h-6 text-green-500"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path d="M1 3h15v13H1zM16 8l4 0l3 3l0 5l-7 0" />
                <circle cx="5.5" cy="18.5" r="2.5" />
                <circle cx="18.5" cy="18.5" r="2.5" />
              </svg>
              <span className="font-semibold text-gray-900">Fast Shipping</span>
            </div>
            <div className="text-right">
              <span className="text-gray-400 text-xs mr-1.5 leading-none">$5.99</span>
              <span className="font-bold text-wyzePurple uppercase leading-none">
                Free
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Satisfaction Guarantee & Checkout */}
      <div>
        {hasItems && (
          <>
            {/* Guarantee Badge */}
            <div className="flex items-center gap-4 mb-6 pt-4 border-t border-gray-200">
              <div className="relative w-20 h-20 flex-shrink-0 select-none">
                <svg
                  className="absolute inset-0 w-full h-full text-wyzePurple fill-current animate-spin-slow"
                  viewBox="0 0 100 100"
                >
                  <path
                    d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0"
                    fill="transparent"
                    id="curve"
                  />
                  <text className="text-[8.5px] font-bold uppercase tracking-widest">
                    <textPath xlinkHref="#curve">
                      Try worry-free for 30 days • 100% Satisfaction Guarantee •
                    </textPath>
                  </text>
                </svg>
                <div className="absolute inset-1.5 bg-wyzePurple rounded-full flex flex-col items-center justify-center text-white text-center p-1 leading-none select-none">
                  <span className="text-xs font-bold">100%</span>
                  <span className="text-[6.5px] uppercase font-bold leading-tight">
                    Wyze satisfaction guarantee
                  </span>
                </div>
              </div>
              <div>
                <h3 className="font-bold text-sm text-gray-900 mb-0.5">
                  30-day hassle-free returns
                </h3>
                <p className="text-[11px] text-gray-500 leading-tight">
                  If you're not totally in love with the product, we will refund you 100%.
                </p>
              </div>
            </div>

            {/* Total Details */}
            <div className="space-y-3">
              <div className="flex items-end justify-between">
                <span className="bg-wyzePurple text-white px-2 py-0.5 rounded text-xs font-bold leading-none mb-1">
                  as low as ${installment}/mo
                </span>
                <div className="text-right">
                  {savings > 0 && (
                    <span className="text-gray-400 line-through text-lg block leading-none mb-0.5">
                      ${compareAtSubtotal.toFixed(2)}
                    </span>
                  )}
                  <span className="text-4xl font-black text-wyzePurple block leading-none">
                    ${total.toFixed(2)}
                  </span>
                </div>
              </div>

              {savings > 0 && (
                <p className="text-green-600 font-bold text-center text-sm leading-tight">
                  Congrats! You're saving ${savings.toFixed(2)} on your security bundle!
                </p>
              )}

              {/* Action Buttons */}
              <button
                type="button"
                className="w-full bg-wyzePurple text-white py-3.5 rounded-wyze font-bold text-lg hover:opacity-90 transition-opacity cursor-pointer text-center block mt-2"
              >
                Checkout
              </button>

              <button
                type="button"
                onClick={handleSave}
                className="w-full text-center text-sm font-semibold text-wyzePurple underline hover:opacity-85 transition-opacity cursor-pointer pt-1"
              >
                Save my system for later
              </button>

              {saveMessage && (
                <p className="text-xs text-green-600 text-center font-semibold mt-1">
                  {saveMessage}
                </p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
