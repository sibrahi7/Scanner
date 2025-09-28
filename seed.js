require('dotenv').config();
const connectDB = require('../config/db');
const Item = require('../models/Item');

const items = [
  { name: 'Organic Almonds', brand: 'Veridian', price: 12, nutrition: { protein_g: 16 }, carbonFootprintKg: 0.5 },
  { name: 'Whole Milk', brand: 'DairyFresh', price: 3.5, nutrition: { protein_g: 8 }, carbonFootprintKg: 1.2 }
];

const run = async () => {
  await connectDB(process.env.MONGO_URI || 'mongodb://localhost:27017/veridian_db');
  await Item.deleteMany({});
  await Item.insertMany(items);
  console.log('Seed complete');
  process.exit(0);
};

run();
