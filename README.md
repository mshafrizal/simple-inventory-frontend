# Simple Inventory Frontend

Modern, responsive frontend for the Simple Inventory management system built with React, TypeScript, and TailwindCSS.

## Features

- ⚡ **Vite** - Lightning fast HMR and build
- ⚛️ **React 19** - Latest React with TypeScript
- 🎨 **TailwindCSS** - Utility-first CSS framework
- 🎯 **shadcn/ui** - High-quality React components
- 📱 **PWA Support** - Installable progressive web app
- 🔍 **Barcode Scanning** - Scan products with camera
- 🌗 **Dark Mode** - Built-in theme support
- ✨ **ESLint + Prettier** - Code quality and formatting
- 📦 **pnpm** - Fast, disk space efficient package manager

## Tech Stack

- **Framework**: React 19 + TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS
- **Components**: shadcn/ui
- **Icons**: Lucide React
- **PWA**: vite-plugin-pwa
- **Linting**: ESLint + Prettier

## Prerequisites

- Node.js 18+ or higher
- pnpm 8+ (install with: `npm install -g pnpm`)

## Getting Started

### Installation

```bash
# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env
```

### Environment Variables

Update `.env` with your API URL:

```env
VITE_API_URL=http://localhost:8080/api/v1
```

### Development

```bash
# Start development server
pnpm dev

# The app will be available at http://localhost:5173
```

### Building for Production

```bash
# Type check
pnpm type-check

# Build
pnpm build

# Preview production build
pnpm preview
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm preview` | Preview production build |
| `pnpm lint` | Run ESLint |
| `pnpm lint:fix` | Fix ESLint errors |
| `pnpm format` | Format code with Prettier |
| `pnpm format:check` | Check code formatting |
| `pnpm type-check` | Run TypeScript type checking |

## Project Structure

```
simple-inventory-frontend/
├── public/                    # Static assets
├── src/
│   ├── components/           # React components
│   │   └── ui/              # shadcn/ui components
│   ├── contexts/            # React contexts
│   ├── hooks/               # Custom React hooks
│   ├── lib/
│   │   ├── api/            # API client and services
│   │   └── utils.ts        # Utility functions
│   ├── pages/              # Page components
│   ├── types/              # TypeScript type definitions
│   ├── App.tsx             # Main App component
│   ├── main.tsx            # Entry point
│   └── index.css           # Global styles
├── .env                    # Environment variables
├── eslint.config.js        # ESLint configuration
├── .prettierrc            # Prettier configuration
├── components.json         # shadcn/ui configuration
├── tailwind.config.js      # TailwindCSS configuration
├── tsconfig.json          # TypeScript configuration
└── vite.config.ts         # Vite configuration
```

## Code Style

This project uses ESLint and Prettier for code quality and formatting:

```bash
# Format all files
pnpm format

# Lint and auto-fix
pnpm lint:fix
```

## PWA Features

The app is configured as a Progressive Web App (PWA):

- ✅ Offline support
- ✅ Install to home screen
- ✅ App-like experience
- ✅ Service worker caching
- ✅ Network-first API caching

## Adding shadcn/ui Components

```bash
# Install a component (e.g., button)
pnpm dlx shadcn@latest add button

# Install multiple components
pnpm dlx shadcn@latest add button card input
```

## API Integration

The frontend connects to the backend API. Make sure the backend is running:

```bash
# Backend should be running at:
http://localhost:8080/api/v1
```

See API documentation in the backend project for available endpoints.

## Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Deployment

### Build

```bash
pnpm build
```

The build output will be in the `dist/` directory.

### Deploy to Static Hosting

The built files can be deployed to any static hosting service:

- Vercel
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static file server

### Docker

```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN npm install -g pnpm && pnpm install --frozen-lockfile
COPY . .
RUN pnpm build

FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

## Contributing

1. Follow the existing code style
2. Run `pnpm lint:fix` and `pnpm format` before committing
3. Ensure `pnpm type-check` passes
4. Test on multiple browsers

## License

MIT
