# Uptora Frontend

A modern React-based frontend application for the Uptora monitoring platform, built with TypeScript, Tailwind CSS, and React Query.

## Features

- **Dashboard**: Real-time monitoring overview with status cards and recent monitors
- **Monitors**: Create, manage, and monitor various types of services (HTTP, Ping, TCP, SSL, Heartbeat, DNS)
- **Incidents**: Track and manage service incidents with root cause analysis
- **Status Pages**: Create and manage public status pages for your services
- **Notifications**: Configure multiple notification channels (Email, Slack, Webhook, Teams, Telegram)
- **Authentication**: Secure login/register with JWT token management
- **Responsive Design**: Mobile-first design that works on all devices

## Tech Stack

- **React 19** - Modern React with hooks
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS** - Utility-first CSS framework
- **React Router v6** - Client-side routing
- **TanStack Query** - Data fetching and caching
- **React Hook Form** - Form handling
- **Axios** - HTTP client
- **Lucide React** - Beautiful icons
- **React Hot Toast** - Toast notifications
- **Vite** - Fast build tool

## Getting Started

### Prerequisites

- Node.js 20.19.0 or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd UptoraFe
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
# Create .env.local file
echo "VITE_API_BASE_URL=http://localhost:5082/api" > .env.local
```

4. Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Layout/         # Layout components (Header, Sidebar, Layout)
│   └── ProtectedRoute.tsx
├── contexts/           # React contexts
│   └── AuthContext.tsx
├── pages/              # Page components
│   ├── Auth/           # Authentication pages
│   ├── Dashboard/      # Dashboard page
│   ├── Monitors/       # Monitors management
│   ├── Incidents/      # Incidents management
│   ├── StatusPages/    # Status pages management
│   └── Notifications/  # Notifications management
├── services/           # API services
│   ├── api.ts         # Base API client
│   ├── authService.ts # Authentication service
│   ├── monitorService.ts # Monitors service
│   └── incidentService.ts # Incidents service
├── types/             # TypeScript type definitions
│   └── index.ts
├── App.tsx            # Main application component
└── main.tsx           # Application entry point
```

## API Integration

The frontend integrates with the Uptora backend API through a centralized API client (`src/services/api.ts`). The API client includes:

- Automatic JWT token management
- Token refresh handling
- Error handling and transformation
- Request/response interceptors

### Environment Variables

- `VITE_API_BASE_URL`: Backend API base URL (default: http://localhost:5082/api)

## Authentication

The application uses JWT-based authentication with automatic token refresh:

- Login/Register forms with validation
- Protected routes that require authentication
- Automatic token refresh when tokens expire
- Secure token storage in localStorage

## Styling

The application uses Tailwind CSS with a custom design system:

- **Colors**: Primary, success, warning, danger color palettes
- **Components**: Reusable button, card, input, and label styles
- **Responsive**: Mobile-first responsive design
- **Dark Mode**: Ready for dark mode implementation

## State Management

- **React Query**: Server state management and caching
- **React Context**: Global authentication state
- **Local State**: Component-level state with useState/useReducer

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style

- TypeScript strict mode enabled
- ESLint configuration for React and TypeScript
- Prettier for code formatting
- Consistent naming conventions

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests and linting
5. Submit a pull request

## License

This project is licensed under the MIT License.