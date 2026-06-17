import { BundleProvider, useBundle } from './context/BundleContext'
import AccordionStep from './components/AccordionStep'
import ReviewPanel from './components/ReviewPanel'
import './App.css'

function BundleBuilderApp() {
  const { steps, loading, error } = useBundle()

  if (loading) {
    return (
      <div className="min-h-screen bg-[#fcfcfc] flex items-center justify-center font-sans">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-wyzePurple border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-semibold">Loading security system catalog...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-[#fcfcfc] flex items-center justify-center font-sans p-6">
        <div className="max-w-md w-full bg-white rounded-wyze border border-red-200 p-6 text-center shadow-sm">
          <svg
            className="w-16 h-16 text-red-500 mx-auto mb-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
          <h2 className="text-xl font-bold text-gray-900 mb-2">Something went wrong</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="bg-wyzePurple text-white px-6 py-2.5 rounded-wyze font-bold hover:opacity-90 transition-opacity cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#fcfcfc] font-sans">
      <div className="mx-auto max-w-[1400px] p-4 md:p-10">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 xl:grid-cols-4 items-start">
          {/* Left: Builder Accordion */}
          <div className="lg:col-span-2 xl:col-span-3 space-y-4">
            {steps.map((step) => (
              <AccordionStep key={step.id} step={step} />
            ))}
          </div>

          {/* Right: Review Panel */}
          <div className="lg:col-span-1">
            <ReviewPanel />
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  return (
    <BundleProvider>
      <BundleBuilderApp />
    </BundleProvider>
  )
}
