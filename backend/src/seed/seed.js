const path = require('path');
require('dotenv').config({ path: path.resolve(__dirname, '../../.env') });
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const Category = require('../models/Category');

const categories = [
  { name: 'Plumber', slug: 'plumber' },
  { name: 'Electrician', slug: 'electrician' },
  { name: 'Tutor', slug: 'tutor' },
  { name: 'Tailor', slug: 'tailor' },
  { name: 'Mechanic', slug: 'mechanic' },
  { name: 'Carpenter', slug: 'carpenter' },
  { name: 'Cleaner', slug: 'cleaner' },
  { name: 'Painter', slug: 'painter' },
  { name: 'AC Technician', slug: 'ac-technician' },
  { name: 'Home Repair', slug: 'home-repair' },
];

const seedCategories = async () => {
  try {
    await connectDB();

    for (const cat of categories) {
      await Category.findOneAndUpdate(
        { slug: cat.slug },
        { $set: cat },
        { upsert: true, returnDocument: 'after', runValidators: true }
      );
    }

    console.log(`Seeded ${categories.length} categories successfully`);
    await mongoose.connection.close();
    process.exit(0);
  } catch (error) {
    console.error('Seed error:', error.message);
    process.exit(1);
  }
};

seedCategories();
