// backend/routes/adminRoutes.js
const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');
const phoneController = require('../controllers/phoneController');
const tabletController = require('../controllers/tabletController');
const watchController = require('../controllers/watchController');
const consoleController = require('../controllers/consoleController');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');
const mediaUpload = require('../middleware/mediaUpload');
const ALLOWED_BRANDS = require('../utils/allowedBrands');

// Models for unified device management
const Phone = require('../models/Phone');
const Tablet = require('../models/Tablet');
const Watch = require('../models/Watch');
const Console = require('../models/Console');
const Repair = require('../models/Repair');
const Setting = require('../models/Setting');

// Public routes
router.post('/login', adminController.login);

// Protected routes - require auth
router.get('/dashboard-stats', auth, adminController.getDashboardStats);
router.post('/change-password', auth, adminController.changePassword);

// Unified device management endpoints
router.get('/devices', auth, async (req, res) => {
  try {
    // Fetch all devices from all collections
    const [phones, tablets, watches, consoles] = await Promise.all([
      Phone.find({}),
      Tablet.find({}),
      Watch.find({}),
      Console.find({})
    ]);
    
    // Combine and add type field
    const allDevices = [
      ...phones.map(device => ({ ...device.toObject(), type: 'phone' })),
      ...tablets.map(device => ({ ...device.toObject(), type: 'tablet' })),
      ...watches.map(device => ({ ...device.toObject(), type: 'watch' })),
      ...consoles.map(device => ({ ...device.toObject(), type: 'console' }))
    ];
    
    // Sort by creation date (newest first)
    allDevices.sort((a, b) => {
      const dateA = new Date(a.createdAt || 0);
      const dateB = new Date(b.createdAt || 0);
      return dateB - dateA;
    });
    
    res.json(allDevices);
  } catch (error) {
    console.error('Error fetching devices:', error);
    res.status(500).json({ message: 'Failed to fetch devices' });
  }
});

// Unified device create endpoint
router.post('/devices', auth, async (req, res) => {
  try {
    const { brand, model, type, image, repairs = [] } = req.body;
    
    // Validate device type
    if (!['phone', 'tablet', 'watch', 'console'].includes(type)) {
      return res.status(400).json({ message: 'Invalid device type' });
    }
    
    // Validate brand against allowed brands
    const allowedBrandsForType = ALLOWED_BRANDS[type];
    if (!allowedBrandsForType || !allowedBrandsForType.includes(brand)) {
      return res.status(400).json({ 
        message: `Invalid brand for ${type}. Allowed brands: ${allowedBrandsForType ? allowedBrandsForType.join(', ') : 'none'}` 
      });
    }
    
    let Model;
    switch(type) {
      case 'phone':
        Model = Phone;
        break;
      case 'tablet':
        Model = Tablet;
        break;
      case 'watch':
        Model = Watch;
        break;
      case 'console':
        Model = Console;
        break;
      default:
        return res.status(400).json({ message: 'Invalid device type' });
    }
    
    const newDevice = new Model({
      brand,
      model,
      image,
      repairs
    });
    
    await newDevice.save();
    res.status(201).json({ ...newDevice.toObject(), type });
  } catch (error) {
    console.error('Error creating device:', error);
    res.status(500).json({ message: 'Failed to create device' });
  }
});

// Unified device update endpoint
router.put('/devices/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { brand, model, image } = req.body;
    
    // Try to update in each collection
    let device = await Phone.findById(id);
    let type = 'phone';
    
    if (!device) {
      device = await Tablet.findById(id);
      type = 'tablet';
    }
    if (!device) {
      device = await Watch.findById(id);
      type = 'watch';
    }
    if (!device) {
      device = await Console.findById(id);
      type = 'console';
    }
    
    if (!device) {
      return res.status(404).json({ message: 'Device not found' });
    }
    
    // Validate brand if it's being updated
    if (brand !== undefined) {
      const allowedBrandsForType = ALLOWED_BRANDS[type];
      if (!allowedBrandsForType || !allowedBrandsForType.includes(brand)) {
        return res.status(400).json({ 
          message: `Invalid brand for ${type}. Allowed brands: ${allowedBrandsForType ? allowedBrandsForType.join(', ') : 'none'}` 
        });
      }
      device.brand = brand;
    }
    
    // Update other fields
    if (model !== undefined) device.model = model;
    if (image !== undefined) device.image = image;
    
    await device.save();
    res.json({ ...device.toObject(), type });
  } catch (error) {
    console.error('Error updating device:', error);
    res.status(500).json({ message: 'Failed to update device' });
  }
});

// Unified device delete endpoint
router.delete('/devices/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    
    // Try to delete from each collection
    let result = await Phone.findByIdAndDelete(id);
    if (!result) result = await Tablet.findByIdAndDelete(id);
    if (!result) result = await Watch.findByIdAndDelete(id);
    if (!result) result = await Console.findByIdAndDelete(id);
    
    if (!result) {
      return res.status(404).json({ message: 'Device not found' });
    }
    
    res.json({ message: 'Device deleted successfully' });
  } catch (error) {
    console.error('Error deleting device:', error);
    res.status(500).json({ message: 'Failed to delete device' });
  }
});

// Image upload
router.post('/upload-image', auth, upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  
  // Return image URL - use full URL in production
  const baseUrl = process.env.NODE_ENV === 'production'
    ? process.env.API_URL || 'https://kentechphonesandrepairs.co.uk'
    : '';
  const imageUrl = `${baseUrl}/uploads/${req.file.filename}`;
  res.json({ imageUrl });
});

// Video/Media upload
router.post('/upload-media', auth, mediaUpload.single('media'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded' });
  }
  
  // Return media URL - use full URL in production
  const baseUrl = process.env.NODE_ENV === 'production'
    ? process.env.API_URL || 'https://kentechphonesandrepairs.co.uk'
    : '';
  const mediaUrl = `${baseUrl}/uploads/${req.file.filename}`;
  res.json({
    mediaUrl,
    fileType: req.file.mimetype.startsWith('video/') ? 'video' : 'image',
    originalName: req.file.originalname
  });
});

// Settings endpoints
router.get('/settings', auth, async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      // Create default settings if none exist
      settings = new Setting({
        siteName: 'Kentech Phones',
        contactEmail: 'support@kentechphonesandrepairs.co.uk',
        contactPhone: '',
        address: '',
        logo: '',
        tagline: 'Your #1 Phone Repair Specialist',
        homeHero: {
          title: 'Kentech Phones',
          subtitle: 'Premium Device Repair & Services',
          ctaText: 'Book a Repair',
          backgroundType: 'video',
          backgroundMedia: '/videos/hero-video.mp4',
          overlayColor: '#ffffff',
          overlayOpacity: 0.1
        },
        aboutHero: {
          title: 'About Kentech Phones',
          subtitle: 'Your trusted tech partners for phones, tablets, watches, consoles and more.',
          backgroundType: 'animation',
          backgroundMedia: '',
          overlayColor: '#ffffff',
          overlayOpacity: 0
        }
      });
      await settings.save();
      console.log('Created default settings document');
    }
    res.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    // Return default settings even if database fails
    const defaultSettings = {
      siteName: 'Kentech Phones',
      logo: '',
      tagline: 'Your #1 Phone Repair Specialist',
      homeHero: {
        title: 'Kentech Phones',
        subtitle: 'Premium Device Repair & Services',
        ctaText: 'Book a Repair',
        backgroundType: 'video',
        backgroundMedia: '/videos/hero-video.mp4',
        overlayColor: '#ffffff',
        overlayOpacity: 0.1
      },
      aboutHero: {
        title: 'About Kentech Phones',
        subtitle: 'Your trusted tech partners for phones, laptops, consoles, VR and PCs.',
        backgroundType: 'animation',
        backgroundMedia: '',
        overlayColor: '#ffffff',
        overlayOpacity: 0
      }
    };
    res.json(defaultSettings);
  }
});

router.put('/settings', auth, async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      settings = new Setting();
    }
    
    // Update fields that are provided
    const updateFields = [
      'siteName', 'contactEmail', 'contactPhone', 'address', 'logo', 'tagline',
      'homeHero', 'aboutHero'
    ];
    
    updateFields.forEach(field => {
      if (req.body[field] !== undefined) {
        if (typeof req.body[field] === 'object' && req.body[field] !== null) {
          // For nested objects like homeHero and aboutHero
          settings[field] = { ...settings[field], ...req.body[field] };
        } else {
          settings[field] = req.body[field];
        }
      }
    });
    
    await settings.save();
    res.json(settings);
  } catch (error) {
    console.error('Error updating settings:', error);
    res.status(500).json({ message: 'Failed to update settings' });
  }
});

// Device routes
// Phones
router.get('/phones', auth, phoneController.getAllPhones);
router.post('/phones', auth, phoneController.insertPhones);
router.get('/phones/:id', auth, phoneController.getPhoneById);
router.put('/phones/:id', auth, phoneController.updatePhone);
router.delete('/phones/:id', auth, phoneController.deletePhone);

// Tablets - Commented out until controller methods are implemented
// router.get('/tablets', auth, tabletController.getAllTablets);
// router.post('/tablets', auth, tabletController.insertTablets);
// router.get('/tablets/:id', auth, tabletController.getTabletById);
// router.put('/tablets/:id', auth, tabletController.updateTablet);
// router.delete('/tablets/:id', auth, tabletController.deleteTablet);

// Watches - Commented out until controller methods are implemented
// router.get('/watches', auth, watchController.getAllWatches);
// router.post('/watches', auth, watchController.insertWatches);
// router.get('/watches/:id', auth, watchController.getWatchById);
// router.put('/watches/:id', auth, watchController.updateWatch);
// router.delete('/watches/:id', auth, watchController.deleteWatch);

// Consoles
router.get('/consoles', auth, consoleController.getAllConsoles);
router.post('/consoles', auth, consoleController.createConsole);
// router.get('/consoles/:id', auth, consoleController.getConsoleById);
// router.put('/consoles/:id', auth, consoleController.updateConsole);
// router.delete('/consoles/:id', auth, consoleController.deleteConsole);

// Repairs - Enhanced for embedded repairs
router.get('/devices/:deviceId/repairs', auth, async (req, res) => {
  try {
    const { deviceId } = req.params;
    let device = null;
    let repairs = [];
    
    // Try to find the device in each collection
    device = await Phone.findById(deviceId);
    if (!device) device = await Tablet.findById(deviceId);
    if (!device) device = await Watch.findById(deviceId);
    if (!device) device = await Console.findById(deviceId);
    
    if (!device) {
      return res.status(404).json({ message: 'Device not found' });
    }
    
    // Return the repairs array from the device
    repairs = device.repairs || [];
    res.json(repairs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.post('/repairs', auth, async (req, res) => {
  try {
    const { repair, price, description, deviceId } = req.body;
    
    // Find which type of device this is
    let device = await Phone.findById(deviceId);
    let Model = Phone;
    
    if (!device) {
      device = await Tablet.findById(deviceId);
      Model = Tablet;
    }
    if (!device) {
      device = await Watch.findById(deviceId);
      Model = Watch;
    }
    if (!device) {
      device = await Console.findById(deviceId);
      Model = Console;
    }
    
    if (!device) {
      return res.status(404).json({ message: 'Device not found' });
    }
    
    // Add the repair to the device's repairs array
    // Clean the price - remove pound sign if present
    const cleanPrice = price && !price.toLowerCase().includes('quote') 
      ? price.toString().replace(/[£,]/g, '') 
      : price;
      
    const newRepair = {
      repair,
      price: cleanPrice,
      ...(description && { description })
    };
    
    device.repairs.push(newRepair);
    await device.save();
    
    // Return the newly created repair with its ID
    const addedRepair = device.repairs[device.repairs.length - 1];
    res.status(201).json(addedRepair);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.put('/repairs/:id', auth, async (req, res) => {
  try {
    const { repair, price, description } = req.body;
    const repairId = req.params.id;
    
    // We need to find the device that contains this repair
    let device = null;
    let Model = null;
    
    // Check all device types
    const deviceTypes = [
      { model: Phone, name: 'Phone' },
      { model: Tablet, name: 'Tablet' },
      { model: Watch, name: 'Watch' },
      { model: Console, name: 'Console' }
    ];
    
    for (const type of deviceTypes) {
      const foundDevice = await type.model.findOne({ 'repairs._id': repairId });
      if (foundDevice) {
        device = foundDevice;
        Model = type.model;
        break;
      }
    }
    
    if (!device) {
      return res.status(404).json({ message: 'Repair not found' });
    }
    
    // Find and update the specific repair
    const repairIndex = device.repairs.findIndex(r => r._id.toString() === repairId);
    if (repairIndex === -1) {
      return res.status(404).json({ message: 'Repair not found' });
    }
    
    // Update the repair
    // Clean the price - remove pound sign if present
    const cleanPrice = price && !price.toLowerCase().includes('quote') 
      ? price.toString().replace(/[£,]/g, '') 
      : price;
      
    device.repairs[repairIndex].repair = repair || device.repairs[repairIndex].repair;
    device.repairs[repairIndex].price = cleanPrice || device.repairs[repairIndex].price;
    if (description !== undefined) {
      device.repairs[repairIndex].description = description;
    }
    
    await device.save();
    res.json(device.repairs[repairIndex]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

router.delete('/repairs/:id', auth, async (req, res) => {
  try {
    const repairId = req.params.id;
    
    // Find the device that contains this repair
    let device = null;
    let Model = null;
    
    const deviceTypes = [
      { model: Phone, name: 'Phone' },
      { model: Tablet, name: 'Tablet' },
      { model: Watch, name: 'Watch' },
      { model: Console, name: 'Console' }
    ];
    
    for (const type of deviceTypes) {
      const foundDevice = await type.model.findOne({ 'repairs._id': repairId });
      if (foundDevice) {
        device = foundDevice;
        Model = type.model;
        break;
      }
    }
    
    if (!device) {
      return res.status(404).json({ message: 'Repair not found' });
    }
    
    // Remove the repair
    device.repairs.pull(repairId);
    await device.save();
    
    res.json({ message: 'Repair removed' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;