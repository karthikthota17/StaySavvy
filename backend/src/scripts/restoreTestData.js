import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Property from '../models/Property.js';
import Booking from '../models/Booking.js';
import { fileURLToPath } from 'url';
import path from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.join(__dirname, '../../../.env') });
dotenv.config(); // Fallback

async function restoreData() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('Connected to MongoDB');

    await User.deleteMany({});
    await Property.deleteMany({});
    await Booking.deleteMany({});

    // Create Users (password is automatically hashed by pre-save hook)
    const surya = await User.create({
      username: 'surya',
      name: 'Surya',
      email: 'surya@gmail.com',
      password: '123456',
      role: 'GUEST',
      phone: '1234567890'
    });
    
    const srinu = await User.create({
      username: 'srinu',
      name: 'Srinu',
      email: 'Srinu@gmail.com',
      password: '123456',
      role: 'GUEST',
      phone: '0987654321'
    });
    
    // Removed duplicate srinu

    await User.create({
      username: 'admin',
      name: 'Admin',
      email: 'admin@gmail.com',
      password: 'admin1234',
      role: 'ADMIN',
      phone: '1112223333'
    });

    await User.create({
      username: 'balija',
      name: 'Balija',
      email: 'Balija@gmail.com',
      password: 'admin1234',
      role: 'ADMIN',
      phone: '4445556666'
    });

    // Create Properties
    const prop1 = await Property.create({
      _id: new mongoose.Types.ObjectId('68167fd7fc8866b35241f1ce'),
      title: 'Luxury New York Apartment',
      description: 'A great apartment',
      location: 'New York',
      price: 250,
      images: ['https://example.com/ny.jpg'],
      amenities: ['wifi', 'ac'],
      maxGuests: 4,
      rating: 4.5,
      availability: [{ startDate: new Date(), endDate: new Date(Date.now() + 864000000), isBooked: false }]
    });

    const prop2 = await Property.create({
      _id: new mongoose.Types.ObjectId('68167fd7fc8866b35241f1cf'),
      title: 'Dubai Luxury Villa',
      description: 'A great villa',
      location: 'Dubai',
      price: 1000,
      images: ['https://example.com/dubai.jpg'],
      amenities: ['wifi', 'ac', 'pool'],
      maxGuests: 8,
      rating: 5.0,
      availability: [{ startDate: new Date(), endDate: new Date(Date.now() + 864000000), isBooked: false }]
    });

    // Create Bookings
    await Booking.create({
      _id: new mongoose.Types.ObjectId('6816e68d98125a459f33ad5d'),
      user: surya._id,
      property: prop1._id,
      checkIn: new Date(),
      checkOut: new Date(Date.now() + 86400000),
      guests: 2,
      totalPrice: 500,
      status: 'confirmed',
      paymentStatus: 'completed'
    });

    console.log('Restored all test data successfully!');
    process.exit(0);
  } catch (err) {
    console.error('Error:', err);
    process.exit(1);
  }
}

restoreData();
