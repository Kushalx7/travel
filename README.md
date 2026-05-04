# AI Travel Planner with Route Optimization and Budget Intelligence

A portfolio-ready full-stack web application that generates intelligent travel itineraries with optimized routes and budget management.

## 🚀 Features

- **Smart Itinerary Generation**: AI-powered day-by-day travel plans based on user preferences
- **Route Optimization**: Minimizes travel time by grouping nearby attractions
- **Budget Intelligence**: Real-time cost tracking and budget recommendations
- **Modern UI**: Clean, responsive design with Tailwind CSS
- **PDF Export**: Save itineraries as downloadable PDFs
- **Trip Management**: Save and manage multiple travel plans

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **jsPDF** - PDF generation

### Backend
- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type-safe backend
- **MongoDB** - Database (with Mongoose ODM)
- **OpenAI API** - AI itinerary generation
- **JWT** - Authentication

### Development Tools
- **Vite** - Frontend build tool
- **ESLint & Prettier** - Code quality
- **Jest** - Testing framework
- **Docker** - Containerization (optional)

## 📁 Project Structure

```
travel/
├── frontend/                 # React frontend application
│   ├── src/
│   │   ├── components/       # Reusable UI components
│   │   ├── pages/           # Page components
│   │   ├── hooks/           # Custom React hooks
│   │   ├── services/        # API service functions
│   │   ├── utils/           # Utility functions
│   │   ├── types/           # TypeScript type definitions
│   │   └── styles/          # Global styles and Tailwind config
│   ├── public/              # Static assets
│   └── package.json
├── backend/                  # Node.js backend application
│   ├── src/
│   │   ├── controllers/     # Route controllers
│   │   ├── models/          # Database models
│   │   ├── routes/          # API routes
│   │   ├── middleware/      # Express middleware
│   │   ├── services/        # Business logic services
│   │   ├── utils/           # Utility functions
│   │   └── config/          # Configuration files
│   ├── tests/               # Backend tests
│   └── package.json
├── shared/                   # Shared code between frontend and backend
│   ├── types/               # Shared TypeScript types
│   └── utils/               # Shared utility functions
├── docs/                     # Documentation
├── scripts/                  # Build and deployment scripts
├── docker-compose.yml        # Docker configuration
└── README.md
```

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB
- OpenAI API key (optional, uses mock data without key)

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd travel
```

2. **Install dependencies**
```bash
# Install frontend dependencies
cd frontend
npm install

# Install backend dependencies
cd ../backend
npm install
```

3. **Set up environment variables**
```bash
# Backend environment variables
cd backend
cp .env.example .env
# Edit .env with your configuration

# Frontend environment variables
cd ../frontend
cp .env.example .env
# Edit .env with your configuration
```

4. **Start the development servers**
```bash
# Start backend server (port 5000)
cd backend
npm run dev

# Start frontend server (port 3000)
cd ../frontend
npm run dev
```

5. **Access the application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## 📖 API Documentation

### Authentication Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout

### Trip Planning Endpoints
- `POST /api/trips/generate` - Generate AI itinerary
- `GET /api/trips` - Get user's saved trips
- `GET /api/trips/:id` - Get specific trip
- `PUT /api/trips/:id` - Update trip
- `DELETE /api/trips/:id` - Delete trip

### Budget Endpoints
- `POST /api/budget/calculate` - Calculate trip budget
- `GET /api/budget/recommendations` - Get budget recommendations

## 🎨 UI Components

### Core Components
- `TripForm` - Trip planning input form
- `ItineraryCard` - Daily itinerary display
- `BudgetBreakdown` - Budget visualization
- `RouteMap` - Route optimization display
- `ExportButton` - PDF export functionality

### Pages
- `Home` - Landing page
- `Planner` - Trip planning form
- `Results` - Generated itinerary
- `SavedTrips` - User's saved trips
- `About` - Project information

## 🧠 AI Features

### Itinerary Generation
The app uses OpenAI's API to generate personalized travel itineraries based on:
- Destination and duration
- User interests and preferences
- Budget constraints
- Travel style and pace

### Route Optimization
Implements the Traveling Salesman Problem (TSP) algorithm to:
- Group nearby attractions
- Minimize travel distances
- Optimize daily routes
- Calculate travel times

### Budget Intelligence
- Real-time cost estimation
- Budget breach warnings
- Alternative suggestions
- Category-wise breakdown

## 🧪 Testing

### Frontend Tests
```bash
cd frontend
npm test
```

### Backend Tests
```bash
cd backend
npm test
```

## 📦 Deployment

### Production Build
```bash
# Build frontend
cd frontend
npm run build

# Start backend in production mode
cd ../backend
npm start
```

### Docker Deployment
```bash
docker-compose up -d
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/travel-planner
JWT_SECRET=your-jwt-secret
OPENAI_API_KEY=your-openai-api-key
NODE_ENV=development
```

#### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_GOOGLE_MAPS_API_KEY=your-google-maps-api-key
```

## 🎯 Future Improvements

- [ ] Real-time collaboration features
- [ ] Mobile app development
- [ ] Integration with booking services
- [ ] Social features and trip sharing
- [ ] Advanced AI personalization
- [ ] Multi-language support
- [ ] Offline mode support
- [ ] Weather integration
- [ ] Travel insurance integration

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Contact

[Your Name] - [Your Email]
[Project Link](https://github.com/yourusername/travel-planner)

---

⭐ If you find this project helpful, please give it a star!
