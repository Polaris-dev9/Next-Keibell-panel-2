import mongoose from 'mongoose';

export * from './models/Checkins';
export * from './models/Checkouts';
export * from './models/Conversations';
export * from './models/Customers';
export * from './models/Messages';
export * from './models/Properties';
export * from './models/PropertyCategories';
export * from './models/Ratings';
export * from './models/Reservations';
export * from './models/RoomBenefits';
export * from './models/RoomCategories';
export * from './models/Rooms';
export * from './models/Services';
export * from './apiFeatures';

let isConnected = false;

export const connectMongo = async () => {
  if (isConnected) {
    return;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error(
      'Add the MONGODB_URI environment variable inside .env.local to use mongoose',
    );
  }

  try {
    if (!mongoose.connection.readyState) {
      await mongoose.connect(process.env.MONGODB_URI, {
        dbName: process.env.MONGODB_DB,
      });
      isConnected = true;
      console.log('MongoDB conectado exitosamente');
    }
  } catch (error) {
    console.error('Error conectando a MongoDB:', error);
    throw error;
  }
};

export default connectMongo;
