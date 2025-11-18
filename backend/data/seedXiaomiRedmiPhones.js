const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

const xiaomiRedmiPhones = [
  // Xiaomi 13 Series
  {
    brand: "Xiaomi",
    model: "Xiaomi 13 Ultra",
    image: "/images/XIAOMI/xiaomi13ultra.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£180" },
      { repair: "Battery Replacement", price: "£70" },
      { repair: "Charging Port Repair", price: "£65" },
      { repair: "Audio Repair", price: "£60" },
      { repair: "Camera Repair", price: "£90" },
      { repair: "Camera Lens", price: "£30" },
      { repair: "Liquid Diagnostics", price: "£65" },
      { repair: "Back Glass Replacement", price: "£75" },
      { repair: "Data Recovery", price: "£130" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Xiaomi 13 Pro",
    image: "/images/XIAOMI/xiaomi13pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£160" },
      { repair: "Battery Replacement", price: "£65" },
      { repair: "Charging Port Repair", price: "£60" },
      { repair: "Audio Repair", price: "£55" },
      { repair: "Camera Repair", price: "£80" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£60" },
      { repair: "Back Glass Replacement", price: "£70" },
      { repair: "Data Recovery", price: "£110" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Xiaomi 13",
    image: "/images/XIAOMI/xiaomi13.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£140" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£55" },
      { repair: "Audio Repair", price: "£50" },
      { repair: "Camera Repair", price: "£70" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£55" },
      { repair: "Back Glass Replacement", price: "£60" },
      { repair: "Data Recovery", price: "£95" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Xiaomi 13 Lite",
    image: "/images/XIAOMI/xiaomi13lite.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£70" }
    ]
  },
  // Xiaomi 12 Series
  {
    brand: "Xiaomi",
    model: "Xiaomi 12T Pro",
    image: "/images/XIAOMI/xiaomi12tpro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£130" },
      { repair: "Battery Replacement", price: "£55" },
      { repair: "Charging Port Repair", price: "£50" },
      { repair: "Audio Repair", price: "£45" },
      { repair: "Camera Repair", price: "£70" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£60" },
      { repair: "Data Recovery", price: "£85" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Xiaomi 12 Pro",
    image: "/images/XIAOMI/xiaomi12pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£140" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£55" },
      { repair: "Audio Repair", price: "£50" },
      { repair: "Camera Repair", price: "£75" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£55" },
      { repair: "Back Glass Replacement", price: "£65" },
      { repair: "Data Recovery", price: "£100" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Xiaomi 12",
    image: "/images/XIAOMI/xiaomi12.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£120" },
      { repair: "Battery Replacement", price: "£55" },
      { repair: "Charging Port Repair", price: "£50" },
      { repair: "Audio Repair", price: "£45" },
      { repair: "Camera Repair", price: "£65" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£80" }
    ]
  },
  // Poco Series
  {
    brand: "Xiaomi",
    model: "Poco F5 Pro",
    image: "/images/XIAOMI/pocof5pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£110" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£60" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£75" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Poco F5",
    image: "/images/XIAOMI/pocof5.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£90" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£50" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£45" },
      { repair: "Data Recovery", price: "£60" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Poco X5 Pro",
    image: "/images/XIAOMI/pocox5pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£80" },
      { repair: "Battery Replacement", price: "£40" },
      { repair: "Charging Port Repair", price: "£35" },
      { repair: "Audio Repair", price: "£30" },
      { repair: "Camera Repair", price: "£45" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£35" },
      { repair: "Back Glass Replacement", price: "£40" },
      { repair: "Data Recovery", price: "£50" }
    ]
  },
  // Redmi Note Series
  {
    brand: "Redmi",
    model: "Redmi Note 12 Pro+",
    image: "/images/XIAOMI/redminote12proplus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£85" },
      { repair: "Battery Replacement", price: "£40" },
      { repair: "Charging Port Repair", price: "£35" },
      { repair: "Audio Repair", price: "£30" },
      { repair: "Camera Repair", price: "£50" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£35" },
      { repair: "Back Glass Replacement", price: "£40" },
      { repair: "Data Recovery", price: "£55" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi Note 12 Pro",
    image: "/images/XIAOMI/redminote12pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£75" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£45" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£45" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi Note 12",
    image: "/images/XIAOMI/redminote12.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£60" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£35" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£35" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi Note 11 Pro",
    image: "/images/XIAOMI/redminote11pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£70" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£40" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£40" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi Note 11",
    image: "/images/XIAOMI/redminote11.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£55" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£30" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi Note 10 Pro",
    image: "/images/XIAOMI/redminote10pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£65" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£40" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£40" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi Note 10",
    image: "/images/XIAOMI/redminote10.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£50" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£30" }
    ]
  },
  // Redmi Regular Series
  {
    brand: "Redmi",
    model: "Redmi 12",
    image: "/images/XIAOMI/redmi12.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£25" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi 11",
    image: "/images/XIAOMI/redmi11.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi 10",
    image: "/images/XIAOMI/redmi10.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  // Redmi 9 Series
  {
    brand: "Redmi",
    model: "Redmi 9T",
    image: "/images/XIAOMI/redmi9t.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi 9A",
    image: "/images/XIAOMI/redmi9a.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£35" },
      { repair: "Battery Replacement", price: "£20" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£20" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  {
    brand: "Redmi",
    model: "Redmi 9",
    image: "/images/XIAOMI/redmi9.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  // Mi Series
  {
    brand: "Xiaomi",
    model: "Mi 11 Ultra",
    image: "/images/XIAOMI/mi11ultra.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£150" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£55" },
      { repair: "Audio Repair", price: "£50" },
      { repair: "Camera Repair", price: "£80" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£55" },
      { repair: "Back Glass Replacement", price: "£70" },
      { repair: "Data Recovery", price: "£100" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Mi 11",
    image: "/images/XIAOMI/mi11.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£120" },
      { repair: "Battery Replacement", price: "£55" },
      { repair: "Charging Port Repair", price: "£50" },
      { repair: "Audio Repair", price: "£45" },
      { repair: "Camera Repair", price: "£65" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£80" }
    ]
  },
  {
    brand: "Xiaomi",
    model: "Mi 10T Pro",
    image: "/images/XIAOMI/mi10tpro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£60" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£70" }
    ]
  }
];

const seedXiaomiRedmiPhones = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    for (const phone of xiaomiRedmiPhones) {
      const exists = await Phone.findOne({ brand: phone.brand, model: phone.model });
      if (!exists) {
        await Phone.create(phone);
        console.log(`Added: ${phone.model}`);
      } else {
        console.log(`Skipped (already exists): ${phone.model}`);
      }
    }

    console.log('Xiaomi/Redmi phones seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding Xiaomi/Redmi phones:', error);
    process.exit(1);
  }
};

seedXiaomiRedmiPhones();