# Bundle Builder - Frontend Take-Home

A multi-step bundle builder with a live review panel, built with React and Tailwind CSS.

## Features

✅ **Multi-step accordion** - 4-step builder for assembling security systems  
✅ **Product selection** - Add/remove products with quantity management  
✅ **Variant selection** - Color variants tracked independently with separate quantities  
✅ **Live review panel** - Real-time summary of selected items with pricing  
✅ **Persistent state** - Selections saved to localStorage  
✅ **Responsive design** - Works on desktop, tablet, and mobile  
✅ **Calculated pricing** - Automatic total with shipping, discounts, and savings display  

## Tech Stack

- **React 19** - UI framework
- **Tailwind CSS 4** - Styling
- **Vite 8** - Build tool
- **localStorage** - Client-side persistence

## Project Structure

```
src/
  components/
    AccordionStep.jsx      # Accordion step container
    ProductCard.jsx        # Product card with variants and stepper
    ReviewPanel.jsx        # Live review/summary panel
    VariantSelector.jsx    # Color variant selector
    Stepper.jsx           # Quantity increment/decrement
    Icons.jsx             # SVG icons
  data/
    products.json         # Product data structure
  App.jsx                 # Main app with state management
  App.css                 # Custom styles
  main.jsx                # Entry point
  index.css               # Tailwind imports
```

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Clone the repository** (or unzip the project)
```bash
cd take-home
```

2. **Install dependencies**
```bash
npm install
```

3. **Start the development server**
```bash
npm run dev
```

The app will be available at `http://localhost:5174` (or the next available port)

### Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## How to Use

1. **Choose your cameras** - Click the first step to expand, select cameras by clicking the + button to add quantities
2. **Select variants** - If available, click color chips to switch variants; each color is tracked separately
3. **Move to next step** - Click "Next" to continue to the next step
4. **View summary** - The right panel updates in real-time with all selections
5. **Save for later** - Click "Save my system for later" to persist your selections (localStorage)
6. **Return anytime** - Your system will be restored when you return

## Key Features Explained

### Variant Selection
- Each color/variant is tracked independently
- Selecting a variant shows that variant's current quantity
- The review panel shows all variants with non-zero quantities as separate line items
- Example: Add 2× Black Cam v4, switch to White (shows 0), add 1× White - review shows both

### Quantity Steppers
- Product cards have steppers to adjust quantities
- Review panel steppers are synced - changes reflect in the builder
- Increment/decrement quantities instantly update pricing

### Live Pricing
- Subtotal calculated from all selected items
- Shipping displayed ($9.99 for orders under $100, free for $100+)
- Total shows pre-discount price struck through if applicable
- Savings amount highlighted in green

### Persistence
- Every selection is saved to localStorage automatically
- Reloading the page restores your exact state
- Clear browser data to reset

## Development

### Code Formatting
```bash
npm run lint
```

### Key Design Decisions

1. **State Structure** - Selections stored as `{[key]: {productId, quantity, variant}}` where key includes variant for multi-variant tracking
2. **Component Architecture** - Parent (App) manages all state; components receive callbacks for updates
3. **Data-Driven** - All products defined in `data/products.json`; no hardcoded markup
4. **Responsive** - Grid layout with Tailwind: stacks on mobile, 2-col on tablet, 3-col on desktop with sticky review panel

## Known Limitations / Future Enhancements

- Product images from external URLs (Unsplash) may not load in all environments
- No backend API - using local JSON data
- "Checkout" button is placeholder (no actual checkout flow)
- Could add animations/transitions for better UX
- Could add form validation for persistence
- Could add undo/redo functionality

## Accessibility

- Semantic HTML structure
- Proper button labeling
- ARIA labels on interactive elements
- Keyboard navigation supported

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Requires ES2020+ support

## License

This is a take-home project for demonstration purposes.
