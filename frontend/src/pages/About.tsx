import { 
  Code, 
  Brain, 
  MapPin, 
  DollarSign,
  Github,
  ExternalLink,
  Mail,
  Heart
} from 'lucide-react'

const About = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Planning',
      description: 'Uses advanced AI algorithms to generate personalized travel itineraries based on user preferences, interests, and constraints.'
    },
    {
      icon: MapPin,
      title: 'Route Optimization',
      description: 'Implements intelligent route planning to minimize travel time and maximize the number of attractions you can visit.'
    },
    {
      icon: DollarSign,
      title: 'Budget Intelligence',
      description: 'Real-time cost estimation and budget management with smart recommendations to help you save money.'
    },
    {
      icon: Code,
      title: 'Modern Tech Stack',
      description: 'Built with React, Node.js, TypeScript, and MongoDB for a robust, scalable, and maintainable application.'
    }
  ]

  const techStack = {
    frontend: [
      { name: 'React 18', description: 'Modern React with hooks and concurrent features' },
      { name: 'TypeScript', description: 'Type-safe development for better code quality' },
      { name: 'Tailwind CSS', description: 'Utility-first CSS framework for rapid styling' },
      { name: 'Vite', description: 'Fast build tool and development server' },
      { name: 'React Router', description: 'Client-side routing for SPA navigation' }
    ],
    backend: [
      { name: 'Node.js', description: 'JavaScript runtime for server-side development' },
      { name: 'Express', description: 'Fast and minimalist web framework' },
      { name: 'MongoDB', description: 'NoSQL database for flexible data storage' },
      { name: 'TypeScript', description: 'Type-safe backend development' },
      { name: 'OpenAI API', description: 'AI integration for smart itinerary generation' }
    ],
    tools: [
      { name: 'Docker', description: 'Containerization for easy deployment' },
      { name: 'Jest', description: 'Testing framework for reliable code' },
      { name: 'ESLint', description: 'Code linting for consistent style' },
      { name: 'Prettier', description: 'Code formatting for clean codebase' }
    ]
  }

  const futureImprovements = [
    'Real-time collaboration features for group trip planning',
    'Mobile app development (React Native)',
    'Integration with booking services (flights, hotels, activities)',
    'Social features and trip sharing capabilities',
    'Advanced AI personalization with machine learning',
    'Multi-language support and internationalization',
    'Offline mode support for traveling without internet',
    'Weather integration and smart activity suggestions',
    'Travel insurance integration and recommendations',
    'Augmented reality features for destination exploration'
  ]

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Hero Section */}
      <section className="text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
          About AI Travel Planner
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          A portfolio-ready full-stack application that demonstrates modern web development skills 
          while solving real-world travel planning challenges with artificial intelligence.
        </p>
      </section>

      {/* Project Overview */}
      <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Project Overview</h2>
        <div className="prose prose-gray max-w-none">
          <p className="text-gray-600 leading-relaxed mb-4">
            AI Travel Planner is a comprehensive travel planning application that uses artificial intelligence 
            to create personalized itineraries with optimized routes and intelligent budget management. 
            This project showcases full-stack development skills with modern technologies and best practices.
          </p>
          <p className="text-gray-600 leading-relaxed">
            The application addresses common travel planning challenges: time-consuming research, route optimization, 
            budget management, and personalization. By leveraging AI and modern web technologies, it provides 
            users with intelligent recommendations and seamless trip planning experience.
          </p>
        </div>
      </section>

      {/* Key Features */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
          Key Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Technology Stack */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
          Technology Stack
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(techStack).map(([category, technologies]) => (
            <div key={category} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4 capitalize">
                {category}
              </h3>
              <div className="space-y-4">
                {technologies.map((tech, index) => (
                  <div key={index}>
                    <div className="font-medium text-gray-900">{tech.name}</div>
                    <div className="text-sm text-gray-600">{tech.description}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Architecture */}
      <section className="bg-gray-50 rounded-xl p-8">
        <h2 className="text-2xl font-semibold text-gray-900 mb-6">Architecture</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Frontend Architecture</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• Component-based React architecture</li>
              <li>• TypeScript for type safety</li>
              <li>• Custom hooks for state management</li>
              <li>• Responsive design with Tailwind CSS</li>
              <li>• Form validation with React Hook Form</li>
              <li>• Client-side routing with React Router</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Backend Architecture</h3>
            <ul className="space-y-2 text-gray-600">
              <li>• RESTful API design</li>
              <li>• MongoDB with Mongoose ODM</li>
              <li>• Express.js middleware architecture</li>
              <li>• JWT authentication</li>
              <li>• Error handling and logging</li>
              <li>• API rate limiting and security</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Future Improvements */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
          Future Improvements
        </h2>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {futureImprovements.map((improvement, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-gray-700">{improvement}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Development Process */}
      <section>
        <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
          Development Process
        </h2>
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Planning & Design</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Requirements analysis and feature planning</li>
                <li>• Database schema design</li>
                <li>• API endpoint design</li>
                <li>• UI/UX wireframing</li>
                <li>• Component architecture planning</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Implementation</h3>
              <ul className="space-y-2 text-gray-600">
                <li>• Backend API development</li>
                <li>• Frontend component development</li>
                <li>• Integration and testing</li>
                <li>• AI service integration</li>
                <li>• Deployment and optimization</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact & Links */}
      <section className="text-center">
        <h2 className="text-2xl font-semibold text-gray-900 mb-8">Connect & Explore</h2>
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="https://github.com/yourusername/travel-planner"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline px-6 py-3 inline-flex items-center space-x-2"
          >
            <Github className="h-5 w-5" />
            <span>View on GitHub</span>
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href="mailto:your.email@example.com"
            className="btn btn-outline px-6 py-3 inline-flex items-center space-x-2"
          >
            <Mail className="h-5 w-5" />
            <span>Contact Developer</span>
          </a>
        </div>
        
        <div className="mt-8 text-gray-600">
          <p className="flex items-center justify-center space-x-2">
            <span>Built with</span>
            <Heart className="h-4 w-4 text-red-500" />
            <span>using modern web technologies</span>
          </p>
        </div>
      </section>
    </div>
  )
}

export default About
