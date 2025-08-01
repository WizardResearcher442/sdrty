# Modern E-commerce Website

A beautiful, fully-featured e-commerce website built with React, TypeScript, and Tailwind CSS.

## Features

- 🛍️ Complete product catalog with filtering and sorting
- 🛒 Shopping cart with persistent storage
- ❤️ Wishlist functionality
- 📱 Fully responsive design
- 🎨 Modern, Apple-inspired UI/UX
- 💳 Checkout process (demo)
- 🔍 Product search and categories
- ⭐ Product ratings and reviews

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Build Tool**: Vite
- **State Management**: React Hooks + Local Storage

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone or download this repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:5173](http://localhost:5173) in your browser

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Manual Deployment Options

### Netlify

1. **Via Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   npm run build
   netlify deploy --prod --dir=dist
   ```

2. **Via Netlify Dashboard:**
   - Drag and drop the `dist` folder to [netlify.com/drop](https://netlify.com/drop)
   - Or connect your Git repository in the Netlify dashboard

### Vercel

```bash
npm install -g vercel
npm run build
vercel --prod
```

### Other Hosting Platforms

After running `npm run build`, upload the contents of the `dist` directory to any static hosting service:

- GitHub Pages
- Firebase Hosting
- AWS S3 + CloudFront
- DigitalOcean App Platform
- Surge.sh

## Project Structure

```
src/
├── components/          # React components
├── data/               # Product data and constants
├── hooks/              # Custom React hooks
├── types/              # TypeScript type definitions
├── App.tsx             # Main application component
├── main.tsx            # Application entry point
└── index.css           # Global styles
```

## Customization

### Adding Products

Edit `src/data/products.ts` to add or modify products.

### Styling

The project uses Tailwind CSS. Customize the design by:
- Modifying `tailwind.config.js`
- Editing component styles
- Adding custom CSS in `src/index.css`

### Features

- Cart data persists in localStorage
- Wishlist data persists in localStorage
- Responsive design works on all screen sizes
- Product images are loaded from Pexels

## License

This project is open source and available under the [MIT License](LICENSE).