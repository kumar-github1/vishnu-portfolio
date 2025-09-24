const mongoose = require('mongoose');
const dotenv = require('dotenv');
const connectDB = require('./config/database');

// Load environment variables
dotenv.config();

const clearDatabase = async () => {
  try {
    // Connect to MongoDB
    await connectDB();

    // Get database instance
    const db = mongoose.connection.db;

    // Get all collections
    const collections = await db.listCollections().toArray();

    console.log('Found collections:', collections.map(c => c.name));

    // Drop all collections
    for (const collection of collections) {
      await db.collection(collection.name).drop();
      console.log(`Dropped collection: ${collection.name}`);
    }

    console.log('Database cleared successfully!');
    process.exit(0);

  } catch (error) {
    console.error('Error clearing database:', error);
    process.exit(1);
  }
};

// Run the cleaner
clearDatabase();