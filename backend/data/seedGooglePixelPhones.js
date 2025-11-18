const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

const googlePixelPhones = [
  // Pixel 9 Series
  {
    brand: "Google Pixel",
    model: "Google Pixel 9 Pro XL",
    image: "/images/GOOGLEPIXEL/googlepixel9proxl.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£220" },
      { repair: "Battery Replacement", price: "£80" },
      { repair: "Charging Port Repair", price: "£75" },
      { repair: "Audio Repair", price: "£70" },
      { repair: "Camera Repair", price: "£100" },
      { repair: "Camera Lens", price: "£35" },
      { repair: "Liquid Diagnostics", price: "£70" },
      { repair: "Back Glass Replacement", price: "£80" },
      { repair: "Data Recovery", price: "£150" }
    ]
  },
  {
    brand: "Google Pixel",
    model: "Google Pixel 9",
    image: "/images/GOOGLEPIXEL/googlepixel9.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£180" },
      { repair: "Battery Replacement", price: "£70" },
      { repair: "Charging Port Repair", price: "£65" },
      { repair: "Audio Repair", price: "£60" },
      { repair: "Camera Repair", price: "£85" },
      { repair: "Camera Lens", price: "£30" },
      { repair: "Liquid Diagnostics", price: "£60" },
      { repair: "Back Glass Replacement", price: "£70" },
      { repair: "Data Recovery", price: "£120" }
    ]
  },
  // Pixel 8 Series
  {
    brand: "Google Pixel",
    model: "Google Pixel 8a",
    image: "/images/GOOGLEPIXEL/googlepixel8a.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£120" },
      { repair: "Battery Replacement", price: "£55" },
      { repair: "Charging Port Repair", price: "£50" },
      { repair: "Audio Repair", price: "£45" },
      { repair: "Camera Repair", price: "£65" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£80" }
    ]
  },
  {
    brand: "Google Pixel",
    model: "Google Pixel 8 Pro",
    image: "/images/GOOGLEPIXEL/GooglePixel8Pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£180" },
      { repair: "Battery Replacement", price: "£70" },
      { repair: "Charging Port Repair", price: "£65" },
      { repair: "Audio Repair", price: "£60" },
      { repair: "Camera Repair", price: "£85" },
      { repair: "Camera Lens", price: "£30" },
      { repair: "Liquid Diagnostics", price: "£60" },
      { repair: "Back Glass Replacement", price: "£70" },
      { repair: "Data Recovery", price: "£120" }
    ]
  },
  {
    brand: "Google Pixel",
    model: "Google Pixel 8",
    image: "/images/GOOGLEPIXEL/google-pixel-8.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£150" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£55" },
      { repair: "Audio Repair", price: "£50" },
      { repair: "Camera Repair", price: "£70" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£55" },
      { repair: "Back Glass Replacement", price: "£60" },
      { repair: "Data Recovery", price: "£100" }
    ]
  },
  // Pixel 7 Series
  {
    brand: "Google Pixel",
    model: "Google Pixel 7a",
    image: "/images/GOOGLEPIXEL/googlepixel7a.avif",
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
  {
    brand: "Google Pixel",
    model: "Google Pixel 7 Pro",
    image: "/images/GOOGLEPIXEL/GooglePixel7Pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£160" },
      { repair: "Battery Replacement", price: "£65" },
      { repair: "Charging Port Repair", price: "£60" },
      { repair: "Audio Repair", price: "£55" },
      { repair: "Camera Repair", price: "£75" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£55" },
      { repair: "Back Glass Replacement", price: "£65" },
      { repair: "Data Recovery", price: "£110" }
    ]
  },
  {
    brand: "Google Pixel",
    model: "Google Pixel 7",
    image: "/images/GOOGLEPIXEL/googlepixel7.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£130" },
      { repair: "Battery Replacement", price: "£55" },
      { repair: "Charging Port Repair", price: "£50" },
      { repair: "Audio Repair", price: "£45" },
      { repair: "Camera Repair", price: "£65" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£90" }
    ]
  },
  // Pixel 6 Series
  {
    brand: "Google Pixel",
    model: "Google Pixel 6a",
    image: "/images/GOOGLEPIXEL/GooglePixel6a.avif",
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
    brand: "Google Pixel",
    model: "Google Pixel 6 Pro",
    image: "/images/GOOGLEPIXEL/GooglePixel6Pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£140" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£55" },
      { repair: "Audio Repair", price: "£50" },
      { repair: "Camera Repair", price: "£70" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£60" },
      { repair: "Data Recovery", price: "£100" }
    ]
  },
  {
    brand: "Google Pixel",
    model: "Google Pixel 6",
    image: "/images/GOOGLEPIXEL/googlepixel6.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£110" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£60" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£80" }
    ]
  },
  // Pixel 5 Series
  {
    brand: "Google Pixel",
    model: "Google Pixel 5a",
    image: "/images/GOOGLEPIXEL/googlepixel5a.avif",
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
  {
    brand: "Google Pixel",
    model: "Google Pixel 5",
    image: "/images/GOOGLEPIXEL/googlepixel5.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£45" },
      { repair: "Data Recovery", price: "£70" }
    ]
  },
  // Pixel 4 Series
  {
    brand: "Google Pixel",
    model: "Google Pixel 4a 5G",
    image: "/images/GOOGLEPIXEL/googlepixel4a5gnew.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£75" },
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
    brand: "Google Pixel",
    model: "Google Pixel 4a",
    image: "/images/GOOGLEPIXEL/googlepixel4anew.avif",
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
    brand: "Google Pixel",
    model: "Google Pixel 4 XL",
    image: "/images/GOOGLEPIXEL/GOOGLEPIXEL4XL.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£90" },
      { repair: "Battery Replacement", price: "£40" },
      { repair: "Charging Port Repair", price: "£35" },
      { repair: "Audio Repair", price: "£30" },
      { repair: "Camera Repair", price: "£50" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£35" },
      { repair: "Back Glass Replacement", price: "£40" },
      { repair: "Data Recovery", price: "£60" }
    ]
  },
  {
    brand: "Google Pixel",
    model: "Google Pixel 4",
    image: "/images/GOOGLEPIXEL/googlepixel4.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£80" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£45" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£50" }
    ]
  },
  // Pixel 3 Series
  {
    brand: "Google Pixel",
    model: "Google Pixel 3a XL",
    image: "/images/GOOGLEPIXEL/GOOGLEPIXEL3AXL.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£65" },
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
    brand: "Google Pixel",
    model: "Google Pixel 3a",
    image: "/images/GOOGLEPIXEL/googlepixel3a.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£60" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£35" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£30" }
    ]
  },
  {
    brand: "Google Pixel",
    model: "Google Pixel 3 XL",
    image: "/images/GOOGLEPIXEL/GOOGLEPIXEL3XL.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£75" },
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
    brand: "Google Pixel",
    model: "Google Pixel 3",
    image: "/images/GOOGLEPIXEL/pixel3.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£65" },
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
  // Pixel 2 Series
  {
    brand: "Google Pixel",
    model: "Google Pixel 2 XL",
    image: "/images/GOOGLEPIXEL/GOOGLEPIXEL2XL.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£60" },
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
    brand: "Google Pixel",
    model: "Google Pixel 2",
    image: "/images/GOOGLEPIXEL/GOOGLEPIXEL2.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£50" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£25" },
      { repair: "Data Recovery", price: "£25" }
    ]
  }
];

const seedGooglePixelPhones = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    for (const phone of googlePixelPhones) {
      await Phone.create(phone);
      console.log(`Added: ${phone.model}`);
    }

    console.log('Google Pixel phones seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding Google Pixel phones:', error);
    process.exit(1);
  }
};

seedGooglePixelPhones();