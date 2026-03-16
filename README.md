# Weather Dashboard

A responsive weather dashboard built with React and TypeScript that displays real-time weather information. Features include current weather display, location search, and a clean modern interface.

## Features

- 🌤️ Real-time weather data fetching
- 🔍 City search functionality
- 📱 Responsive design
- ⚡ Built with React 18 and TypeScript
- 🎨 Modern SCSS styling
- 🌐 REST API integration

## Technologies Used

- React.js 18
- TypeScript
- SCSS
- HTML5
- CSS3
- OpenWeatherMap API (REST)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd weather-dashboard
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

### API Configuration

For production use, obtain a free API key from [OpenWeatherMap](https://openweathermap.org/api) and replace the demo key in `src/App.tsx`. The app currently uses demo data for portfolio demonstration.

## Available Scripts

- `npm start` - Runs the app in development mode
- `npm run build` - Builds the app for production
- `npm test` - Launches the test runner

## Project Structure

```
src/
├── App.tsx          # Main application component
├── App.scss         # Application styles
└── index.tsx        # Application entry point
```

## Features Demonstrated

- React functional components with hooks
- TypeScript interfaces and type safety
- REST API integration with error handling
- Responsive SCSS styling with variables
- Form handling and state management
- Modern ES6+ JavaScript features