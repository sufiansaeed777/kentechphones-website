const mongoose = require('mongoose');
const Phone = require('../models/Phone');
require('dotenv').config();

const huaweiPhones = [
  // Honor 200 Series
  {
    brand: "Huawei",
    model: "Honor 200 Pro",
    image: "/images/HUAWEI/HUAWEI/honor200pro.avif",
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
    brand: "Huawei",
    model: "Honor 200 Lite",
    image: "/images/HUAWEI/HUAWEI/HONOR200LITE.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£70" }
    ]
  },
  {
    brand: "Huawei",
    model: "Honor 200 Smart",
    image: "/images/HUAWEI/HUAWEI/HONOR200SMART.avif",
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
  // Honor 90 Series
  {
    brand: "Huawei",
    model: "Honor 90",
    image: "/images/HUAWEI/HUAWEI/honor90.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£120" },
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
    brand: "Huawei",
    model: "Honor 90 Lite",
    image: "/images/HUAWEI/HUAWEI/honor90lite.avif",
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
  // P Series
  {
    brand: "Huawei",
    model: "P60 Pro",
    image: "/images/HUAWEI/HUAWEI/huaweip60pro.avif",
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
    brand: "Huawei",
    model: "P50 Pro",
    image: "/images/HUAWEI/HUAWEI/huaweip50pro.avif",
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
    brand: "Huawei",
    model: "P30 Pro",
    image: "/images/HUAWEI/HUAWEI/huaweip30pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£120" },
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
    brand: "Huawei",
    model: "P30",
    image: "/images/HUAWEI/HUAWEI/huaweip30.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
      { repair: "Battery Replacement", price: "£50" },
      { repair: "Charging Port Repair", price: "£45" },
      { repair: "Audio Repair", price: "£40" },
      { repair: "Camera Repair", price: "£60" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£45" },
      { repair: "Back Glass Replacement", price: "£55" },
      { repair: "Data Recovery", price: "£70" }
    ]
  },
  {
    brand: "Huawei",
    model: "P30 Lite",
    image: "/images/HUAWEI/HUAWEI/huaweip30lite.avif",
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
    brand: "Huawei",
    model: "P20 Pro",
    image: "/images/HUAWEI/HUAWEI/huaweip20pro.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£90" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£55" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£50" },
      { repair: "Data Recovery", price: "£60" }
    ]
  },
  {
    brand: "Huawei",
    model: "P20",
    image: "/images/HUAWEI/HUAWEI/huaweip20.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£70" },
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
    brand: "Huawei",
    model: "P20 Lite",
    image: "/images/HUAWEI/HUAWEI/huaweip20lite.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£60" },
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
  // Mate Series
  {
    brand: "Huawei",
    model: "Mate 20",
    image: "/images/HUAWEI/HUAWEI/huaweimate20.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£85" },
      { repair: "Battery Replacement", price: "£45" },
      { repair: "Charging Port Repair", price: "£40" },
      { repair: "Audio Repair", price: "£35" },
      { repair: "Camera Repair", price: "£50" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£40" },
      { repair: "Back Glass Replacement", price: "£45" },
      { repair: "Data Recovery", price: "£55" }
    ]
  },
  // Honor X Series
  {
    brand: "Huawei",
    model: "Honor X9c",
    image: "/images/HUAWEI/HUAWEI/honorx9c.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£85" },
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
    brand: "Huawei",
    model: "Honor X9",
    image: "/images/HUAWEI/HUAWEI/honorx9.avif",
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
    brand: "Huawei",
    model: "Honor X8",
    image: "/images/HUAWEI/HUAWEI/honorx8.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£65" },
      { repair: "Battery Replacement", price: "£35" },
      { repair: "Charging Port Repair", price: "£30" },
      { repair: "Audio Repair", price: "£25" },
      { repair: "Camera Repair", price: "£35" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£30" },
      { repair: "Back Glass Replacement", price: "£35" },
      { repair: "Data Recovery", price: "£40" }
    ]
  },
  {
    brand: "Huawei",
    model: "Honor X7b",
    image: "/images/HUAWEI/HUAWEI/HONORX7B.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£55" },
      { repair: "Battery Replacement", price: "£30" },
      { repair: "Charging Port Repair", price: "£25" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£30" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£25" },
      { repair: "Back Glass Replacement", price: "£30" },
      { repair: "Data Recovery", price: "£35" }
    ]
  },
  {
    brand: "Huawei",
    model: "Honor X6b",
    image: "/images/HUAWEI/HUAWEI/HONORX6B.avif",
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
    brand: "Huawei",
    model: "Honor X6a",
    image: "/images/HUAWEI/HUAWEI/HONORX6A.avif",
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
  // Honor Series
  {
    brand: "Huawei",
    model: "Honor 10",
    image: "/images/HUAWEI/HUAWEI/honor10.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£60" },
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
    brand: "Huawei",
    model: "Honor 10 Lite",
    image: "/images/HUAWEI/HUAWEI/honor10lite.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£50" },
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
    brand: "Huawei",
    model: "Honor 9x",
    image: "/images/HUAWEI/HUAWEI/honor9x.avif",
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
    brand: "Huawei",
    model: "Honor 8x",
    image: "/images/HUAWEI/HUAWEI/honor8x.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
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
    brand: "Huawei",
    model: "Honor 7b",
    image: "/images/HUAWEI/HUAWEI/honor7b.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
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
  // Magic Series
  {
    brand: "Huawei",
    model: "Honor Magic 6 Lite",
    image: "/images/HUAWEI/HUAWEI/magic6lite.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£100" },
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
    brand: "Huawei",
    model: "Honor Magic 5 Lite",
    image: "/images/HUAWEI/HUAWEI/magic5lite.avif",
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
  // Y Series
  {
    brand: "Huawei",
    model: "Y9s",
    image: "/images/HUAWEI/HUAWEI/huaweiy9s.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£50" },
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
    brand: "Huawei",
    model: "Y9a",
    image: "/images/HUAWEI/HUAWEI/huaweiy9a.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£50" },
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
    brand: "Huawei",
    model: "Y9",
    image: "/images/HUAWEI/HUAWEI/huaweiy9.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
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
    brand: "Huawei",
    model: "Y8p",
    image: "/images/HUAWEI/HUAWEI/HUAWEIY8P.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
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
    brand: "Huawei",
    model: "Y7a",
    image: "/images/HUAWEI/HUAWEI/HUAWEIY7A.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£40" },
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
    brand: "Huawei",
    model: "Y70",
    image: "/images/HUAWEI/HUAWEI/huaweiy70.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£45" },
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
    brand: "Huawei",
    model: "Y70 Lite",
    image: "/images/HUAWEI/HUAWEI/huaweiy70lite.avif",
    repairs: [
      { repair: "Screen Replacement", price: "£35" },
      { repair: "Battery Replacement", price: "£20" },
      { repair: "Charging Port Repair", price: "£20" },
      { repair: "Audio Repair", price: "£20" },
      { repair: "Camera Repair", price: "£25" },
      { repair: "Camera Lens", price: "£20" },
      { repair: "Liquid Diagnostics", price: "£20" },
      { repair: "Back Glass Replacement", price: "£20" },
      { repair: "Data Recovery", price: "£25" }
    ]
  },
  {
    brand: "Huawei",
    model: "Y62",
    image: "/images/HUAWEI/HUAWEI/HUAWEIY62019.avif",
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
    brand: "Huawei",
    model: "Y61",
    image: "/images/HUAWEI/HUAWEI/huaweiy61.avif",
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
    brand: "Huawei",
    model: "Y60",
    image: "/images/HUAWEI/HUAWEI/HUAWEIY60.avif",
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
    brand: "Huawei",
    model: "Y6",
    image: "/images/HUAWEI/HUAWEI/huaweiy6.avif",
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
  }
];

const seedHuaweiPhones = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/gadgets-xperts', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB connected');

    for (const phone of huaweiPhones) {
      const exists = await Phone.findOne({ brand: phone.brand, model: phone.model });
      if (!exists) {
        await Phone.create(phone);
        console.log(`Added: ${phone.model}`);
      } else {
        console.log(`Skipped (already exists): ${phone.model}`);
      }
    }

    console.log('Huawei phones seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding Huawei phones:', error);
    process.exit(1);
  }
};

seedHuaweiPhones();