const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

const oppoPhones = [
  // Oppo Find Series
  {
    brand: "Oppo",
    model: "Oppo Find X6 Pro",
    image: "/images/OPPO/oppofindx6pro.avif",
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
    brand: "Oppo",
    model: "Oppo Find X5 Pro",
    image: "/images/OPPO/oppofindx5pro.avif",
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
    brand: "Oppo",
    model: "Oppo Find X3 Pro",
    image: "/images/OPPO/oppofindx3pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£140" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£55" },
      { repair: "Audio Repair", price: "£50" },
      { repair: "Camera Repair", price: "£70" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£55" },
      { repair: "Back Glass Replacement", price: "£65" },
      { repair: "Data Recovery", price: "£95" }
    ]
  },
  // Oppo Reno Series
  {
    brand: "Oppo",
    model: "Oppo Reno 10 Pro+",
    image: "/images/OPPO/opporeno10proplus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£140" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£55" },
      { repair: "Audio Repair", price: "£50" },
      { repair: "Camera Repair", price: "£75" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£55" },
      { repair: "Back Glass Replacement", price: "£60" },
      { repair: "Data Recovery", price: "£95" }
    ]
  },
  {
    brand: "Oppo",
    model: "Oppo Reno 10 Pro",
    image: "/images/OPPO/opporeno10pro.avif",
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
    brand: "Oppo",
    model: "Oppo Reno 10",
    image: "/images/OPPO/opporeno10.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£65" }
    ]
  },
  {
    brand: "Oppo",
    model: "Oppo Reno 8 Pro",
    image: "/images/OPPO/opporeno8pro.avif",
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
    brand: "Oppo",
    model: "Oppo Reno 8",
    image: "/images/OPPO/opporeno8.avif",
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
    brand: "Oppo",
    model: "Oppo Reno 7",
    image: "/images/OPPO/opporeno7.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£85" },
      { repair: "Battery Replacement", price: "£40" },
      { repair: "Charging Port Repair", price: "£35" },
      { repair: "Audio Repair", price: "£30" },
      { repair: "Camera Repair", price: "£45" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£35" },
      { repair: "Back Glass Replacement", price: "£40" },
      { repair: "Data Recovery", price: "£55" }
    ]
  },
  {
    brand: "Oppo",
    model: "Oppo Reno 6 Pro",
    image: "/images/OPPO/opporeno6pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£95" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£45" },
      { repair: "Data Recovery", price: "£65" }
    ]
  },
  {
    brand: "Oppo",
    model: "Oppo Reno 6",
    image: "/images/OPPO/opporeno6.avif",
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
  // Oppo A Series
  {
    brand: "Oppo",
    model: "Oppo A78 5G",
    image: "/images/OPPO/oppoa785g.avif",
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
    brand: "Oppo",
    model: "Oppo A57",
    image: "/images/OPPO/oppoa57.avif",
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
  {
    brand: "Oppo",
    model: "Oppo A54 5G",
    image: "/images/OPPO/oppoa545g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£55" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£35" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£35" }
    ]
  }
];

const seedOppoPhones = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    for (const phone of oppoPhones) {
      const exists = await Phone.findOne({ brand: phone.brand, model: phone.model });
      if (!exists) {
        await Phone.create(phone);
        console.log(`Added: ${phone.model}`);
      } else {
        console.log(`Skipped (already exists): ${phone.model}`);
      }
    }

    console.log('Oppo phones seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding Oppo phones:', error);
    process.exit(1);
  }
};

seedOppoPhones();