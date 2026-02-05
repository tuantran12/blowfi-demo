# AI Training Platform Mobile App Demo

A fully functional React application demonstrating a gamified learning platform where users chat with AI about finance, watch advertisements to earn energy, compete in guilds, and claim monthly rewards.

## Features

- **AI Chat Interface**: Interactive chat with AI finance tutor
- **Watch Ads System**: Earn energy and points by watching advertisements
- **Guild System**: Compete with other users in team-based rankings
- **Rewards & Claims**: Convert earned points into various reward types
- **Smooth Animations**: Polished UI with framer-motion animations
- **Mobile-First Design**: Optimized for iPhone 14 Pro (393px × 852px)

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Lucide React** for icons
- **Vite** for build tooling
- **Jest** and **React Testing Library** for testing
- **Fast-check** for property-based testing

## Getting Started

### Prerequisites

- Node.js 18+ and npm

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Run tests in watch mode
npm test:watch

# Build for production
npm run build
```

## Project Structure

```
ai-training-platform/
├── src/
│   ├── App.tsx              # Main application component
│   ├── types.ts             # TypeScript interfaces
│   ├── mockData.ts          # Sample data for demo
│   ├── index.css            # Global styles
│   ├── main.tsx             # Application entry point
│   └── setupTests.ts        # Test configuration
├── tailwind.config.js       # Tailwind CSS configuration
├── vite.config.ts           # Vite configuration
├── jest.config.js           # Jest configuration
└── package.json             # Dependencies and scripts
```

## Design System

### Colors

- **Primary Gradient**: `#6366f1` → `#8b5cf6`
- **Dark Background**: `#0f172a`
- **Glassmorphism**: Semi-transparent cards with backdrop blur

### Typography

- **Font Family**: Inter
- **H1**: 28px bold
- **H2**: 24px bold
- **Body**: 16px regular

### Spacing

- **Base Unit**: 4px
- **Common Gaps**: 12px, 24px
- **Border Radius**: 16px (cards), 12px (buttons)

## Requirements

This project implements all requirements specified in:
- `.kiro/specs/ai-training-platform/requirements.md`
- `.kiro/specs/ai-training-platform/design.md`
- `.kiro/specs/ai-training-platform/tasks.md`

## Testing

The project includes comprehensive testing:

- **Unit Tests**: Specific examples and edge cases
- **Property-Based Tests**: Universal correctness properties
- **Integration Tests**: User flows and screen transitions
- **Accessibility Tests**: ARIA labels, keyboard navigation, contrast ratios

Target coverage: 80%+

## License

MIT
