const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

const samsungPhones = [
  // Galaxy S24 Series
  {
    brand: "Samsung",
    model: "Galaxy S24 Ultra",
    image: "/images/samsung/samsungs24ultra.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£280" },
      { repair: "Battery Replacement", price: "£95" },
      { repair: "Charging Port Repair", price: "£85" },
      { repair: "Audio Repair", price: "£75" },
      { repair: "Camera Repair", price: "£120" },
      { repair: "Camera Lens", price: "£40" },
      { repair: "Liquid Diagnostics", price: "£80" },
      { repair: "Back Glass Replacement", price: "£90" },
      { repair: "Data Recovery", price: "£200" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S24 Plus",
    image: "/images/samsung/samsungs24plus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£250" },
      { repair: "Battery Replacement", price: "£85" },
      { repair: "Charging Port Repair", price: "£80" },
      { repair: "Audio Repair", price: "£70" },
      { repair: "Camera Repair", price: "£110" },
      { repair: "Camera Lens", price: "£35" },
      { repair: "Liquid Diagnostics", price: "£75" },
      { repair: "Back Glass Replacement", price: "£85" },
      { repair: "Data Recovery", price: "£180" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S24",
    image: "/images/samsung/samsungs24.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£220" },
      { repair: "Battery Replacement", price: "£75" },
      { repair: "Charging Port Repair", price: "£75" },
      { repair: "Audio Repair", price: "£65" },
      { repair: "Camera Repair", price: "£100" },
      { repair: "Camera Lens", price: "£30" },
      { repair: "Liquid Diagnostics", price: "£70" },
      { repair: "Back Glass Replacement", price: "£80" },
      { repair: "Data Recovery", price: "£160" }
    ]
  },
  // Galaxy S23 Series
  {
    brand: "Samsung",
    model: "Galaxy S23 Ultra",
    image: "/images/samsung/galaxys23ultra.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£240" },
      { repair: "Battery Replacement", price: "£85" },
      { repair: "Charging Port Repair", price: "£75" },
      { repair: "Audio Repair", price: "£70" },
      { repair: "Camera Repair", price: "£110" },
      { repair: "Camera Lens", price: "£35" },
      { repair: "Liquid Diagnostics", price: "£75" },
      { repair: "Back Glass Replacement", price: "£85" },
      { repair: "Data Recovery", price: "£180" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S23 Plus",
    image: "/images/samsung/galaxys23plus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£210" },
      { repair: "Battery Replacement", price: "£75" },
      { repair: "Charging Port Repair", price: "£70" },
      { repair: "Audio Repair", price: "£65" },
      { repair: "Camera Repair", price: "£100" },
      { repair: "Camera Lens", price: "£30" },
      { repair: "Liquid Diagnostics", price: "£70" },
      { repair: "Back Glass Replacement", price: "£80" },
      { repair: "Data Recovery", price: "£160" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S23",
    image: "/images/samsung/galaxys23.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£180" },
      { repair: "Battery Replacement", price: "£70" },
      { repair: "Charging Port Repair", price: "£65" },
      { repair: "Audio Repair", price: "£60" },
      { repair: "Camera Repair", price: "£90" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£65" },
      { repair: "Back Glass Replacement", price: "£75" },
      { repair: "Data Recovery", price: "£140" }
    ]
  },
  // Galaxy S22 Series
  {
    brand: "Samsung",
    model: "Galaxy S22 Ultra",
    image: "/images/samsung/galaxys22ultra.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£200" },
      { repair: "Battery Replacement", price: "£75" },
      { repair: "Charging Port Repair", price: "£70" },
      { repair: "Audio Repair", price: "£65" },
      { repair: "Camera Repair", price: "£100" },
      { repair: "Camera Lens", price: "£30" },
      { repair: "Liquid Diagnostics", price: "£70" },
      { repair: "Back Glass Replacement", price: "£80" },
      { repair: "Data Recovery", price: "£160" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S22 Plus",
    image: "/images/samsung/galaxys22plus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£170" },
      { repair: "Battery Replacement", price: "£65" },
      { repair: "Charging Port Repair", price: "£65" },
      { repair: "Audio Repair", price: "£60" },
      { repair: "Camera Repair", price: "£90" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£65" },
      { repair: "Back Glass Replacement", price: "£75" },
      { repair: "Data Recovery", price: "£140" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S22",
    image: "/images/samsung/galaxys22.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£150" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£60" },
      { repair: "Audio Repair", price: "£55" },
      { repair: "Camera Repair", price: "£80" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£60" },
      { repair: "Back Glass Replacement", price: "£70" },
      { repair: "Data Recovery", price: "£120" }
    ]
  },
  // Galaxy S21 Series
  {
    brand: "Samsung",
    model: "Galaxy S21 Ultra",
    image: "/images/samsung/galaxys21ultra.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£170" },
      { repair: "Battery Replacement", price: "£65" },
      { repair: "Charging Port Repair", price: "£65" },
      { repair: "Audio Repair", price: "£60" },
      { repair: "Camera Repair", price: "£90" },
      { repair: "Camera Lens", price: "£25" },
      { repair: "Liquid Diagnostics", price: "£65" },
      { repair: "Back Glass Replacement", price: "£75" },
      { repair: "Data Recovery", price: "£140" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S21 Plus",
    image: "/images/samsung/samsungs21plus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£140" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£60" },
      { repair: "Audio Repair", price: "£55" },
      { repair: "Camera Repair", price: "£80" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£60" },
      { repair: "Back Glass Replacement", price: "£70" },
      { repair: "Data Recovery", price: "£120" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S21",
    image: "/images/samsung/samsungs21.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£120" },
      { repair: "Battery Replacement", price: "£55" },
      { repair: "Charging Port Repair", price: "£55" },
      { repair: "Audio Repair", price: "£50" },
      { repair: "Camera Repair", price: "£70" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£55" },
      { repair: "Back Glass Replacement", price: "£65" },
      { repair: "Data Recovery", price: "£100" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S21 FE",
    image: "/images/samsung/galaxys21fe.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£110" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£50" },
      { repair: "Audio Repair", price: "£45" },
      { repair: "Camera Repair", price: "£65" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£60" },
      { repair: "Data Recovery", price: "£90" }
    ]
  },
  // Galaxy S20 Series
  {
    brand: "Samsung",
    model: "Galaxy S20 Ultra",
    image: "/images/samsung/galaxys20ultra.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£140" },
      { repair: "Battery Replacement", price: "£60" },
      { repair: "Charging Port Repair", price: "£60" },
      { repair: "Audio Repair", price: "£55" },
      { repair: "Camera Repair", price: "£80" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£60" },
      { repair: "Back Glass Replacement", price: "£70" },
      { repair: "Data Recovery", price: "£120" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S20 Plus",
    image: "/images/samsung/samsungs20plus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£120" },
      { repair: "Battery Replacement", price: "£55" },
      { repair: "Charging Port Repair", price: "£55" },
      { repair: "Audio Repair", price: "£50" },
      { repair: "Camera Repair", price: "£70" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£55" },
      { repair: "Back Glass Replacement", price: "£65" },
      { repair: "Data Recovery", price: "£100" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S20",
    image: "/images/samsung/Samsung-Galaxy-S21 plus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£50" },
      { repair: "Audio Repair", price: "£45" },
      { repair: "Camera Repair", price: "£60" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£60" },
      { repair: "Data Recovery", price: "£80" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S20 FE",
    image: "/images/samsung/galaxys20fe.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£90" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£70" }
    ]
  },
  // Galaxy S10 Series
  {
    brand: "Samsung",
    model: "Galaxy S10 Plus",
    image: "/images/samsung/galaxys10plus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£90" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£70" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S10",
    image: "/images/samsung/galaxys10.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£80" },
      { repair: "Battery Replacement", price: "£40" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£50" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£60" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S10e",
    image: "/images/samsung/galaxys10e.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£70" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£35" },
      { repair: "Audio Repair", price: "£30" },
      { repair: "Camera Repair", price: "£45" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£35" },
      { repair: "Back Glass Replacement", price: "£45" },
      { repair: "Data Recovery", price: "£50" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S10 Lite",
    image: "/images/samsung/galaxys10lite.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£75" },
      { repair: "Battery Replacement", price: "£40" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£50" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£55" }
    ]
  },
  // Galaxy S9 Series
  {
    brand: "Samsung",
    model: "Galaxy S9 Plus",
    image: "/images/samsung/samsungs9plus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£70" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£35" },
      { repair: "Audio Repair", price: "£30" },
      { repair: "Camera Repair", price: "£45" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£35" },
      { repair: "Back Glass Replacement", price: "£45" },
      { repair: "Data Recovery", price: "£50" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S9",
    image: "/images/samsung/galaxys9.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£60" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£40" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£40" },
      { repair: "Data Recovery", price: "£40" }
    ]
  },
  // Galaxy S8 Series
  {
    brand: "Samsung",
    model: "Galaxy S8 Plus",
    image: "/images/samsung/galaxys8plus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£60" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£40" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£40" },
      { repair: "Data Recovery", price: "£40" }
    ]
  },
  {
    brand: "Samsung",
    model: "Galaxy S8",
    image: "/images/samsung/galaxys8.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£50" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£35" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£30" }
    ]
  }
];

const seedSamsungPhones = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    for (const phone of samsungPhones) {
      await Phone.create(phone);
      console.log(`Added: ${phone.model}`);
    }

    console.log('Samsung phones seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding Samsung phones:', error);
    process.exit(1);
  }
};

seedSamsungPhones();