const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

const motorolaPhones = [
  // Motorola Edge Series
  {
    brand: "Motorola",
    model: "Motorola Edge 40 Pro",
    image: "/images/MOTOROLA/motorolaedge40pro.avif",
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
    brand: "Motorola",
    model: "Motorola Edge 40",
    image: "/images/MOTOROLA/motorolaedge40.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£130" },
      { repair: "Battery Replacement", price: "£55" },
      { repair: "Charging Port Repair", price: "£50" },
      { repair: "Audio Repair", price: "£45" },
      { repair: "Camera Repair", price: "£65" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£50" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£85" }
    ]
  },
  {
    brand: "Motorola",
    model: "Motorola Edge 30 Ultra",
    image: "/images/MOTOROLA/motorolaedge30ultra.avif",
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
    brand: "Motorola",
    model: "Motorola Edge 30 Pro",
    image: "/images/MOTOROLA/motorolaedge30pro.avif",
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
    brand: "Motorola",
    model: "Motorola Edge 30",
    image: "/images/MOTOROLA/motorolaedge30.avif",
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
    brand: "Motorola",
    model: "Motorola Edge 30 Neo",
    image: "/images/MOTOROLA/motorolaedge30neo.avif",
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
    brand: "Motorola",
    model: "Motorola Edge 20 Pro",
    image: "/images/MOTOROLA/motorolaedge20pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£120" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£65" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£80" }
    ]
  },
  {
    brand: "Motorola",
    model: "Motorola Edge 20",
    image: "/images/MOTOROLA/motorolaedge20.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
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
    brand: "Motorola",
    model: "Motorola Edge Plus",
    image: "/images/MOTOROLA/motorolaedgeplus.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£130" },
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
  // Motorola G Series
  {
    brand: "Motorola",
    model: "Moto G84 5G",
    image: "/images/MOTOROLA/motog845g.avif",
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
    brand: "Motorola",
    model: "Moto G73 5G",
    image: "/images/MOTOROLA/motog735g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£75" },
      { repair: "Battery Replacement", price: "£40" },
      { repair: "Charging Port Repair", price: "£35" },
      { repair: "Audio Repair", price: "£30" },
      { repair: "Camera Repair", price: "£45" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£35" },
      { repair: "Back Glass Replacement", price: "£40" },
      { repair: "Data Recovery", price: "£45" }
    ]
  },
  {
    brand: "Motorola",
    model: "Moto G72",
    image: "/images/MOTOROLA/motog72.avif",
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
    brand: "Motorola",
    model: "Moto G62 5G",
    image: "/images/MOTOROLA/motog625g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£65" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£40" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£35" }
    ]
  },
  {
    brand: "Motorola",
    model: "Moto G54 5G",
    image: "/images/MOTOROLA/motog545g.avif",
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
    brand: "Motorola",
    model: "Moto G53 5G",
    image: "/images/MOTOROLA/motog535g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£65" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£35" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£35" }
    ]
  },
  {
    brand: "Motorola",
    model: "Moto G52",
    image: "/images/MOTOROLA/motog52.avif",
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
    brand: "Motorola",
    model: "Moto G42",
    image: "/images/MOTOROLA/motog42.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£55" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£25" }
    ]
  },
  {
    brand: "Motorola",
    model: "Moto G32",
    image: "/images/MOTOROLA/motog32.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£50" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  {
    brand: "Motorola",
    model: "Moto G31",
    image: "/images/MOTOROLA/motog31.avif",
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
    brand: "Motorola",
    model: "Moto G30",
    image: "/images/MOTOROLA/motog30.avif",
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
    brand: "Motorola",
    model: "Moto G22",
    image: "/images/MOTOROLA/motog22.avif",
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
    brand: "Motorola",
    model: "Moto G200 5G",
    image: "/images/MOTOROLA/motog2005g.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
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
    brand: "Motorola",
    model: "Moto G100",
    image: "/images/MOTOROLA/motog100.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£90" },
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
    brand: "Motorola",
    model: "Moto G14",
    image: "/images/MOTOROLA/motog14.avif",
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
    brand: "Motorola",
    model: "Moto G13",
    image: "/images/MOTOROLA/motog13.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
      { repair: "Battery Replacement", price: "£25" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£20" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£20" }
    ]
  },
  // Motorola E Series
  {
    brand: "Motorola",
    model: "Moto E32",
    image: "/images/MOTOROLA/motoe32.avif",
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
    brand: "Motorola",
    model: "Moto E22",
    image: "/images/MOTOROLA/motoe22.avif",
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
    brand: "Motorola",
    model: "Moto E20",
    image: "/images/MOTOROLA/motoe20.avif",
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
    brand: "Motorola",
    model: "Moto E13",
    image: "/images/MOTOROLA/motoe13.avif",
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
  // Motorola Razr Series
  {
    brand: "Motorola",
    model: "Motorola Razr 40 Ultra",
    image: "/images/MOTOROLA/motorolarazr40ultra.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£300" },
      { repair: "Battery Replacement", price: "£100" },
      { repair: "Charging Port Repair", price: "£90" },
      { repair: "Audio Repair", price: "£80" },
      { repair: "Camera Repair", price: "£120" },
      { repair: "Camera Lens", price: "£40" },
      { repair: "Liquid Diagnostics", price: "£90" },
      { repair: "Back Glass Replacement", price: "£100" },
      { repair: "Data Recovery", price: "£200" }
    ]
  },
  {
    brand: "Motorola",
    model: "Motorola Razr 40",
    image: "/images/MOTOROLA/motorolarazr40.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£250" },
      { repair: "Battery Replacement", price: "£80" },
      { repair: "Charging Port Repair", price: "£75" },
      { repair: "Audio Repair", price: "£70" },
      { repair: "Camera Repair", price: "£100" },
      { repair: "Camera Lens", price: "£35" },
      { repair: "Liquid Diagnostics", price: "£75" },
      { repair: "Back Glass Replacement", price: "£85" },
      { repair: "Data Recovery", price: "£160" }
    ]
  },
  {
    brand: "Motorola",
    model: "Motorola Razr 2022",
    image: "/images/MOTOROLA/motorolarazr2022.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£280" },
      { repair: "Battery Replacement", price: "£90" },
      { repair: "Charging Port Repair", price: "£80" },
      { repair: "Audio Repair", price: "£75" },
      { repair: "Camera Repair", price: "£110" },
      { repair: "Camera Lens", price: "£35" },
      { repair: "Liquid Diagnostics", price: "£80" },
      { repair: "Back Glass Replacement", price: "£90" },
      { repair: "Data Recovery", price: "£180" }
    ]
  },
  // Motorola One Series
  {
    brand: "Motorola",
    model: "Motorola One Zoom",
    image: "/images/MOTOROLA/motorolaonezoom.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£80" },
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
    brand: "Motorola",
    model: "Motorola One Vision",
    image: "/images/MOTOROLA/motorolaonevision.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£70" },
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
    brand: "Motorola",
    model: "Motorola One Action",
    image: "/images/MOTOROLA/motorolaoneaction.avif",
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
    brand: "Motorola",
    model: "Motorola One Fusion Plus",
    image: "/images/MOTOROLA/motorolaonefusionplus.avif",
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
    brand: "Motorola",
    model: "Motorola One 5G",
    image: "/images/MOTOROLA/motorolaone5g.avif",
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
  // ThinkPhone
  {
    brand: "Motorola",
    model: "ThinkPhone by Motorola",
    image: "/images/MOTOROLA/thinkphone.avif",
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
  }
];

const seedMotorolaPhones = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    for (const phone of motorolaPhones) {
      const exists = await Phone.findOne({ brand: phone.brand, model: phone.model });
      if (!exists) {
        await Phone.create(phone);
        console.log(`Added: ${phone.model}`);
      } else {
        console.log(`Skipped (already exists): ${phone.model}`);
      }
    }

    console.log('Motorola phones seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding Motorola phones:', error);
    process.exit(1);
  }
};

seedMotorolaPhones();