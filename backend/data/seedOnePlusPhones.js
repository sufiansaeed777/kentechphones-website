const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

const onePlusPhones = [
  {
    brand: "OnePlus",
    model: "OnePlus 12",
    image: "/images/ONEPLUS/oneplus12new.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£200" },
      { repair: "Battery Replacement", price: "£75" },
      { repair: "Charging Port Repair", price: "£70" },
      { repair: "Audio Repair", price: "£65" },
      { repair: "Camera Repair", price: "£90" },
      { repair: "Camera Lens", price: "£30" },
      { repair: "Liquid Diagnostics", price: "£65" },
      { repair: "Back Glass Replacement", price: "£75" },
      { repair: "Data Recovery", price: "£140" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 11",
    image: "/images/ONEPLUS/ONEPLUS.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£170" },
      { repair: "Battery Replacement", price: "£65" },
      { repair: "Charging Port Repair", price: "£60" },
      { repair: "Audio Repair", price: "£55" },
      { repair: "Camera Repair", price: "£80" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£60" },
      { repair: "Back Glass Replacement", price: "£70" },
      { repair: "Data Recovery", price: "£120" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 10 Pro",
    image: "/images/ONEPLUS/ONEPLUS.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£150" },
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
    brand: "OnePlus",
    model: "OnePlus 10T",
    image: "/images/ONEPLUS/ONEPLUS.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£140" },
      { repair: "Battery Replacement", price: "£55" },
      { repair: "Charging Port Repair", price: "£50" },
      { repair: "Audio Repair", price: "£45" },
      { repair: "Camera Repair", price: "£70" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£60" },
      { repair: "Data Recovery", price: "£90" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 9 Pro",
    image: "/images/ONEPLUS/oneplus9.avif",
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
    brand: "OnePlus",
    model: "OnePlus 9",
    image: "/images/ONEPLUS/oneplus9.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£110" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£60" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£75" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 8T",
    image: "/images/ONEPLUS/oneplus8t.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£65" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 8 Pro",
    image: "/images/ONEPLUS/ONEPLUS8PRO.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£110" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£60" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£75" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 8",
    image: "/images/ONEPLUS/ONEPLUS8.avif",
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
    brand: "OnePlus",
    model: "OnePlus 7T Pro",
    image: "/images/ONEPLUS/ONEPLUS7TPRO.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£95" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£65" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 7T",
    image: "/images/ONEPLUS/ONEPLUS7T.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£85" },
      { repair: "Battery Replacement", price: "£40" },
      { repair: "Charging Port Repair", price: "£35" },
      { repair: "Audio Repair", price: "£30" },
      { repair: "Camera Repair", price: "£50" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£35" },
      { repair: "Back Glass Replacement", price: "£45" },
      { repair: "Data Recovery", price: "£55" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 7 Pro",
    image: "/images/ONEPLUS/ONEPLUS7PRO.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£90" },
      { repair: "Battery Replacement", price: "£40" },
      { repair: "Charging Port Repair", price: "£35" },
      { repair: "Audio Repair", price: "£30" },
      { repair: "Camera Repair", price: "£50" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£35" },
      { repair: "Back Glass Replacement", price: "£45" },
      { repair: "Data Recovery", price: "£60" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 7",
    image: "/images/ONEPLUS/ONEPLUS7.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£75" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£45" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£40" },
      { repair: "Data Recovery", price: "£50" }
    ]
  },
  {
    brand: "OnePlus",
    model: "OnePlus 6T",
    image: "/images/ONEPLUS/ONEPLUS6T.avif",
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
    brand: "OnePlus",
    model: "OnePlus 6",
    image: "/images/ONEPLUS/ONEPLUS6.avif",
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
    brand: "OnePlus",
    model: "OnePlus 5T",
    image: "/images/ONEPLUS/ONEPLUS5T.avif",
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
    brand: "OnePlus",
    model: "OnePlus 5",
    image: "/images/ONEPLUS/ONEPLUS5.avif",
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
  {
    brand: "OnePlus",
    model: "OnePlus 3T",
    image: "/images/ONEPLUS/ONEPLUS3T.avif",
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
  },
  {
    brand: "OnePlus",
    model: "OnePlus 3",
    image: "/images/ONEPLUS/ONEPLUS3.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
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
    brand: "OnePlus",
    model: "OnePlus Nord",
    image: "/images/ONEPLUS/oneplusnord.avif",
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
    brand: "OnePlus",
    model: "OnePlus Nord 2",
    image: "/images/ONEPLUS/oneplusnord.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£75" },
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
    brand: "OnePlus",
    model: "OnePlus Nord CE",
    image: "/images/ONEPLUS/oneplusnord.avif",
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
  }
];

const seedOnePlusPhones = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    for (const phone of onePlusPhones) {
      await Phone.create(phone);
      console.log(`Added: ${phone.model}`);
    }

    console.log('OnePlus phones seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding OnePlus phones:', error);
    process.exit(1);
  }
};

seedOnePlusPhones();