import { createContext, useContext, useState, useEffect } from 'react'

const BundleContext = createContext()

export function useBundle() {
  const context = useContext(BundleContext)
  if (!context) {
    throw new Error('useBundle must be used within a BundleProvider')
  }
  return context
}

export function BundleProvider({ children }) {
  const [steps, setSteps] = useState([])
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const getSavedState = () => {
    if (typeof localStorage === 'undefined') return null
    const saved = localStorage.getItem('bundleBuilder')
    if (!saved) return null
    try {
      return JSON.parse(saved)
    } catch {
      return null
    }
  }

  const savedState = getSavedState()
  const [expandedStep, setExpandedStep] = useState(savedState?.expandedStep ?? 1)
  const [selections, setSelections] = useState(savedState?.selections || {})
  const [saveMessage, setSaveMessage] = useState('')

  // Fetch steps and products from json-server
  useEffect(() => {
    async function fetchData() {
      try {
        setLoading(true)
        const [stepsRes, productsRes] = await Promise.all([
          fetch('http://localhost:3001/steps'),
          fetch('http://localhost:3001/products')
        ])

        if (!stepsRes.ok || !productsRes.ok) {
          throw new Error('Failed to fetch data from JSON server')
        }

        const stepsData = await stepsRes.json()
        const productsData = await productsRes.json()

        setSteps(stepsData)
        setProducts(productsData)
        setError(null)
      } catch (err) {
        console.error(err)
        setError('Could not load bundle builder catalog from API.')
      } finally {
        setLoading(false)
      }
    }
    fetchData()
  }, [])

  useEffect(() => {
    if (saveMessage) {
      const timeout = window.setTimeout(() => setSaveMessage(''), 2000)
      return () => window.clearTimeout(timeout)
    }
  }, [saveMessage])

  // Save to localStorage when selections or active step change
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(
        'bundleBuilder',
        JSON.stringify({ selections, expandedStep })
      )
    }
  }, [selections, expandedStep, loading])

  const handleSave = () => {
    localStorage.setItem(
      'bundleBuilder',
      JSON.stringify({ selections, expandedStep })
    )
    setSaveMessage('Your system is saved for later.')
  }

  const getNextStepLabel = (currentStepId) => {
    const currentIndex = steps.findIndex((step) => Number(step.id) === Number(currentStepId))
    const nextStep = steps[currentIndex + 1]
    return nextStep ? nextStep.title : ''
  }

  const toggleStep = (stepId) => {
    setExpandedStep((prev) => (Number(prev) === Number(stepId) ? null : Number(stepId)))
  }

  const updateSelection = (productId, quantity, variant = null) => {
    setSelections((prev) => {
      const key = variant ? `${productId}-${variant}` : productId
      const updated = { ...prev }

      if (quantity === 0) {
        delete updated[key]
      } else {
        updated[key] = { productId, quantity, variant }
      }

      return updated
    })
  }

  const getStepProducts = (category) => {
    return products.filter((p) => p.category === category)
  }

  const getCountForStep = (category) => {
    const categoryProducts = getStepProducts(category)
    const productIds = categoryProducts.map((p) => p.id)
    return new Set(
      Object.values(selections)
        .filter((s) => productIds.includes(s.productId))
        .map((s) => s.productId)
    ).size
  }

  const handleNextStep = (stepId) => {
    const nextStep = Number(stepId) + 1
    if (nextStep <= 4) {
      setExpandedStep(nextStep)
    }
  }

  return (
    <BundleContext.Provider
      value={{
        steps,
        products,
        loading,
        error,
        expandedStep,
        selections,
        saveMessage,
        updateSelection,
        toggleStep,
        handleNextStep,
        handleSave,
        getNextStepLabel,
        getStepProducts,
        getCountForStep,
      }}
    >
      {children}
    </BundleContext.Provider>
  )
}
