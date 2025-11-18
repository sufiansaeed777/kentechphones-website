const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

const samsungASeriesPhones = [
  // A50 Series
  {
    brand: "Samsung",
    model: "Samsung A55",
    image: "/images/samsung/a55.jpeg",
    repairs: [
      { repair: "Screen Replacement", price: "£85" },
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
    brand: "Samsung",
    model: "Samsung A54",
    image: "/images/samsung/a54.jpg",
    repairs: [
      { repair: "Screen Replacement", price: "£80" },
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
    brand: "Samsung",
    model: "Samsung A53",
    image: "/images/samsung/a53.webp",
    repairs: [
      { repair: "Screen Replacement", price: "£75" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£40" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£50" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A52s 5G",
    image: "/images/samsung/a52s5g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£70" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£40" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£45" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A52",
    image: "/images/samsung/a52_4g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£65" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£35" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£40" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A51",
    image: "/images/samsung/a51.jpg",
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
    brand: "Samsung",
    model: "Samsung A50",
    image: "/images/samsung/a50.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£55" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£30" }
    ]
  },
  // A30 Series
  {
    brand: "Samsung",
    model: "Samsung A35",
    image: "/images/samsung/a35.jpeg",
    repairs: [
      { repair: "Screen Replacement", price: "£65" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£40" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£45" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A34 5G",
    image: "/images/samsung/a34_5g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£60" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£35" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£40" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A33",
    image: "/images/samsung/a33.webp",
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
  },
  {
    brand: "Samsung",
    model: "Samsung A32 5G",
    image: "/images/samsung/SAMSUNGA325G.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£50" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£30" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A32",
    image: "/images/samsung/a32_4g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£25" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A31",
    image: "/images/samsung/a31.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£25" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A30",
    image: "/images/samsung/a30.png",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
      { repair: "Battery Replacement", price: "£20" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  // A20 Series
  {
    brand: "Samsung",
    model: "Samsung A25",
    image: "/images/samsung/a25.webp",
    repairs: [
      { repair: "Screen Replacement", price: "£50" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£30" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A24",
    image: "/images/samsung/a24.webp",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£25" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A23",
    image: "/images/samsung/a23.jpg",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
      { repair: "Battery Replacement", price: "£20" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A22 5G",
    image: "/images/samsung/a22_5g.jpeg",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
      { repair: "Battery Replacement", price: "£20" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A22 4G",
    image: "/images/samsung/a22_4g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£35" },
      { repair: "Battery Replacement", price: "£20" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A21s",
    image: "/images/samsung/a21s.jpeg",
    repairs: [
      { repair: "Screen Replacement", price: "£35" },
      { repair: "Battery Replacement", price: "£20" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A20",
    image: "/images/samsung/SAMSUNGA20.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£30" },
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
    brand: "Samsung",
    model: "Samsung A20e",
    image: "/images/samsung/SAMSUNGA20E.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£30" },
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
    brand: "Samsung",
    model: "Samsung A20s",
    image: "/images/samsung/SAMSUNGA20S.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£30" },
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
  // A10 Series
  {
    brand: "Samsung",
    model: "Samsung A15 5G",
    image: "/images/samsung/SAMSUNGA155G.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
      { repair: "Battery Replacement", price: "£20" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  {
    brand: "Samsung",
    model: "Samsung A15",
    image: "/images/samsung/SAMSUNGA15.avif",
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
    brand: "Samsung",
    model: "Samsung A14",
    image: "/images/samsung/SAMSUNGA14.avif",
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
    brand: "Samsung",
    model: "Samsung A13",
    image: "/images/samsung/SAMSUNGA13.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£30" },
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
    brand: "Samsung",
    model: "Samsung A12",
    image: "/images/samsung/SAMSUNGA12.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£30" },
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
    brand: "Samsung",
    model: "Samsung A11",
    image: "/images/samsung/SAMSUNGA11.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£25" },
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
    brand: "Samsung",
    model: "Samsung A10s",
    image: "/images/samsung/SAMSUNGA10S.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£25" },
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
  // A0 Series
  {
    brand: "Samsung",
    model: "Samsung A05s",
    image: "/images/samsung/SAMSUNGA05S.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£25" },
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
    brand: "Samsung",
    model: "Samsung A04s",
    image: "/images/samsung/SAMSUNG A04S.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£25" },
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
    brand: "Samsung",
    model: "Samsung A04",
    image: "/images/samsung/SAMSUNGA04.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£20" },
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
    brand: "Samsung",
    model: "Samsung A03s",
    image: "/images/samsung/SAMSUNGA03S.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£20" },
      { repair: "Battery Replacement", price: "£20" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£20" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£20" }
    ]
  }
];

const seedSamsungASeriesPhones = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    for (const phone of samsungASeriesPhones) {
      await Phone.create(phone);
      console.log(`Added: ${phone.model}`);
    }

    console.log('Samsung A-Series phones seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding Samsung A-Series phones:', error);
    process.exit(1);
  }
};

seedSamsungASeriesPhones();