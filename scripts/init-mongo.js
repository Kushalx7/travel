// MongoDB initialization script
// This script runs when the MongoDB container starts for the first time

// Switch to the travel-planner database
db = db.getSiblingDB('travel-planner');

// Create collections with validators
db.createCollection('users', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['email', 'password', 'name'],
      properties: {
        email: {
          bsonType: 'string',
          pattern: '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        },
        password: {
          bsonType: 'string',
          minLength: 8
        },
        name: {
          bsonType: 'string',
          minLength: 2
        }
      }
    }
  }
});

db.createCollection('trips', {
  validator: {
    $jsonSchema: {
      bsonType: 'object',
      required: ['userId', 'destination', 'duration', 'budget', 'itinerary'],
      properties: {
        userId: {
          bsonType: 'objectId'
        },
        destination: {
          bsonType: 'string',
          minLength: 2
        },
        duration: {
          bsonType: 'int',
          minimum: 1
        },
        budget: {
          bsonType: 'double',
          minimum: 0
        }
      }
    }
  }
});

// Create indexes for better performance
db.users.createIndex({ email: 1 }, { unique: true });
db.trips.createIndex({ userId: 1 });
db.trips.createIndex({ destination: 1 });
db.trips.createIndex({ createdAt: -1 });

// Insert sample data (optional)
db.users.insertOne({
  email: 'demo@travelplanner.com',
  password: '$2b$10$example.hash.here', // This would be a real hash in production
  name: 'Demo User',
  createdAt: new Date(),
  updatedAt: new Date()
});

print('Database initialized successfully');
