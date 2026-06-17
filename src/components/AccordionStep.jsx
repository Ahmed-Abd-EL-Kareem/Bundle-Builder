import { useBundle } from '../context/BundleContext'
import ProductCard from './ProductCard'
import {
  ChevronUp,
  ChevronDown,
  CameraIcon,
  ShieldIcon,
  SensorsIcon,
  LayersIcon,
} from './Icons'

function StepIcon({ type, className }) {
  switch (type) {
    case 'camera':
      return <CameraIcon className={className} />
    case 'plan':
      return <ShieldIcon className={className} />
    case 'sensor':
      return <SensorsIcon className={className} />
    case 'protection':
      return <LayersIcon className={className} />
    default:
      return null
  }
}

export default function AccordionStep({ step }) {
  const {
    expandedStep,
    toggleStep,
    getStepProducts,
    getCountForStep,
    handleNextStep,
    getNextStepLabel,
  } = useBundle()

  const isExpanded = Number(expandedStep) === Number(step.id)
  const products = getStepProducts(step.category)
  const selectedCount = getCountForStep(step.category)
  const nextLabel = getNextStepLabel(step.id)

  const handleToggle = () => {
    toggleStep(step.id)
  }

  const handleNext = () => {
    handleNextStep(step.id)
  }

  if (isExpanded) {
    return (
      <section className="border border-gray-200 rounded-wyze overflow-hidden bg-wyzeLightBlue">
        {/* Expanded Header */}
        <button
          type="button"
          onClick={handleToggle}
          className="w-full p-4 bg-white border-b border-gray-200 flex justify-between items-center text-left hover:bg-gray-50 transition-colors cursor-pointer select-none"
        >
          <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Step {step.id} of 4
          </span>
        </button>

        {/* Expanded Content */}
        <div className="p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-2xl font-bold flex items-center gap-3 text-gray-900">
              <StepIcon type={step.icon} className="w-8 h-8" />
              {step.title}
            </h1>
            <button
              type="button"
              onClick={handleToggle}
              className="text-wyzePurple font-semibold flex items-center gap-1 hover:opacity-80 transition-opacity cursor-pointer"
            >
              {selectedCount} selected
              <ChevronUp className="w-4 h-4 text-wyzePurple" />
            </button>
          </div>

          {/* Product Grid */}
          <div className="flex flex-wrap gap-4 mb-8 justify-center">
            {products.map((product) => (
              <div
                key={product.id}
                className="w-full sm:w-[calc(50%-8px)] flex flex-col"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>

          {/* Next Button */}
          {step.id < 4 && nextLabel && (
            <div className="text-center">
              <button
                type="button"
                onClick={handleNext}
                className="border border-wyzePurple text-wyzePurple px-8 py-2 rounded-md font-bold hover:bg-wyzePurple hover:text-white transition-colors cursor-pointer"
              >
                Next: {nextLabel}
              </button>
            </div>
          )}
        </div>
      </section>
    )
  }

  // Collapsed Step
  return (
    <section className="border border-gray-200 rounded-wyze bg-white">
      <button
        type="button"
        onClick={handleToggle}
        className="w-full p-4 flex justify-between items-center text-left hover:bg-gray-50 transition-colors cursor-pointer select-none"
      >
        <div className="flex flex-col">
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">
            Step {step.id} of 4
          </span>
          <h2 className="text-xl font-bold flex items-center gap-3 text-gray-900 mt-1.5 leading-none">
            <StepIcon type={step.icon} className="w-6 h-6" />
            {step.title}
          </h2>
        </div>
        <ChevronDown className="w-5 h-5 text-wyzePurple" />
      </button>
    </section>
  )
}
