// backend/models/Setting.js
const mongoose = require('mongoose');

const SettingSchema = new mongoose.Schema({
  siteName: {
    type: String,
    default: 'Kentech Phones'
  },
  contactEmail: {
    type: String,
    default: 'support@kentechphonerepairs.co.uk'
  },
  contactPhone: {
    type: String,
    default: ''
  },
  address: {
    type: String,
    default: ''
  },
  logo: {
    type: String,
    default: ''
  },
  tagline: {
    type: String,
    default: 'Your #1 Phone Repair Specialist'
  },
  // Contact information
  contactInfo: {
    phone: {
      type: String,
      default: '07944 859580'
    },
    email: {
      type: String,
      default: 'support@kentechphonerepairs.co.uk'
    },
    address: {
      type: String,
      default: '24-25 New Rd, Gravesend DA11 0AA'
    }
  },
  // Bank account details for payments
  bankDetails: {
    accountName: {
      type: String,
      default: 'KENTECH PHONES LTD'
    },
    sortCode: {
      type: String,
      default: '40-18-00'
    },
    accountNumber: {
      type: String,
      default: '21621653'
    }
  },
  // Landing page hero section
  homeHero: {
    title: {
      type: String,
      default: 'Kentech Phones'
    },
    subtitle: {
      type: String,
      default: 'Premium Device Repair & Services'
    },
    ctaText: {
      type: String,
      default: 'Book a Repair'
    },
    backgroundType: {
      type: String,
      enum: ['video', 'image', 'animation'],
      default: 'video'
    },
    backgroundMedia: {
      type: String,
      default: '/videos/hero-video.mp4'
    },
    overlayColor: {
      type: String,
      default: '#ffffff'
    },
    overlayOpacity: {
      type: Number,
      min: 0,
      max: 1,
      default: 0.1
    }
  },
  // About page hero section
  aboutHero: {
    title: {
      type: String,
      default: 'About Kentech Phones'
    },
    subtitle: {
      type: String,
      default: 'Your trusted tech partners for phones, tablets, watches, consoles and more.'
    },
    backgroundType: {
      type: String,
      enum: ['video', 'image', 'animation'],
      default: 'animation'
    },
    backgroundMedia: {
      type: String,
      default: ''
    },
    overlayColor: {
      type: String,
      default: '#ffffff'
    },
    overlayOpacity: {
      type: Number,
      min: 0,
      max: 1,
      default: 0
    }
  }
});

module.exports = mongoose.model('Setting', SettingSchema);