// server.js
require('dotenv').config(); // Ensure environment variables are loaded first
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db'); // Assuming you have './config/db.js'
const nodemailer = require('nodemailer');
const { validateBookingData } = require('./middleware/validation'); // Assuming you have './middleware/validation.js'
const stripe = require('stripe')(process.env.STRIPE_SECRET_KEY); // Initialize Stripe
const multer = require('multer'); // For file uploads
const jwt = require('jsonwebtoken'); // For admin authentication
const bcrypt = require('bcryptjs'); // For password hashing

// --- Basic Server Setup ---
// 1) Connect to MongoDB (Ensure connectDB function exists and handles connection)
connectDB();

// 2) Initialize Express
const app = express();

// 3) Middleware
app.use(cors()); // Enable CORS (configure origins in production)
app.use(express.json()); // Parse JSON request bodies

// --- Configure File Upload Middleware ---
// Create upload directory if it doesn't exist
const uploadDir = path.join(__dirname, 'uploads');
const fs = require('fs');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure multer storage
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    // Create unique filename with original extension
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, file.fieldname + '-' + uniqueSuffix + ext);
  }
});

const upload = multer({
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB file size limit
  fileFilter: function (req, file, cb) {
    // Only allow images
    if (!file.originalname.match(/\.(jpg|jpeg|png|webp)$/)) {
      return cb(new Error('Only image files are allowed!'), false);
    }
    cb(null, true);
  }
});

// Serve uploaded files
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// --- Admin Authentication Middleware ---
const authenticateAdmin = (req, res, next) => {
  // Get token from header
  const token = req.header('Authorization')?.replace('Bearer ', '');
  
  // Check if no token
  if (!token) {
    return res.status(401).json({ message: 'No token, authorization denied' });
  }
  
  // Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Token is not valid' });
  }
};

// --- Application Routes ---
// 4) Import & Mount your existing application routes (Ensure these files exist)
try {
    const phoneRoutes = require('./routes/phoneRoutes');
    const consoleRoutes = require('./routes/consoleRoutes');
    const repairRoutes = require('./routes/repairRoutes');
    const watchRoutes = require('./routes/watchRoutes');
    const tabletRoutes = require('./routes/tabletRoutes');
    const adminRoutes = require('./routes/adminRoutes');

    app.use('/api/phones', phoneRoutes);
    app.use('/api/consoles', consoleRoutes);
    app.use('/api/repairs', repairRoutes);
    app.use('/api/watches', watchRoutes);
    app.use('/api/tablets', tabletRoutes);
    app.use('/api/admin', adminRoutes);
    console.log('Application routes mounted successfully.');
} catch (routeError) {
    console.error("Error mounting application routes:", routeError);
    // Decide if the server should proceed without these routes or exit
}

// --- Import Models ---
const Phone = require('./models/Phone');
const Tablet = require('./models/Tablet');
const Watch = require('./models/Watch');
const Console = require('./models/Console');
const Repair = require('./models/Repair');
const User = require('./models/User');
const Setting = require('./models/Setting');

// Test route
app.get('/api', (req, res) => {
  res.json({ message: 'API Root - OK' });
});

// Public settings endpoint for frontend
app.get('/api/settings', async (req, res) => {
  try {
    let settings = await Setting.findOne();
    if (!settings) {
      // Create default settings if none exist
      settings = new Setting();
      await settings.save();
    }
    
    // Return only public settings (exclude sensitive admin data)
    const publicSettings = {
      siteName: settings.siteName,
      logo: settings.logo,
      tagline: settings.tagline,
      homeHero: settings.homeHero,
      aboutHero: settings.aboutHero,
      contactInfo: settings.contactInfo,
      bankDetails: settings.bankDetails
    };

    res.json(publicSettings);
  } catch (error) {
    console.error('Error fetching public settings:', error);
    res.status(500).json({ message: 'Failed to fetch settings' });
  }
});

// --- Environment-specific domains for redirects ---
const FRONTEND_DOMAIN_DEV = process.env.FRONTEND_DOMAIN_DEV || 'http://localhost:3000';
const FRONTEND_DOMAIN_PROD = process.env.FRONTEND_DOMAIN_PROD || 'https://kentechphonesandrepairs.co.uk'; // Replace with your actual production frontend URL if different
const FRONTEND_DOMAIN = process.env.NODE_ENV === 'production' ? FRONTEND_DOMAIN_PROD : FRONTEND_DOMAIN_DEV;
console.log(`Using FRONTEND_DOMAIN: ${FRONTEND_DOMAIN} (NODE_ENV: ${process.env.NODE_ENV})`);

// ===================================
// ADMIN ROUTES (Now handled by adminRoutes.js)
// All admin routes including:
// - /api/admin/login
// - /api/admin/dashboard-stats
// - /api/admin/devices (CRUD)
// - /api/admin/phones, tablets, watches, consoles (CRUD)
// - /api/admin/repairs (CRUD)
// - /api/admin/upload-image
// - /api/admin/upload-media
// - /api/admin/settings (GET/PUT)
// ===================================


// =============================
// Stripe: Create PaymentIntent Endpoint (For Stripe Elements in Modal)
// =============================
app.post('/api/create-payment-intent', async (req, res) => {
  const { amount } = req.body; // Expect amount in the smallest currency unit (e.g., pence)

  // Basic validation
  if (!amount || typeof amount !== 'number' || amount <= 0) {
      console.warn('Create PaymentIntent: Invalid amount received:', amount);
      return res.status(400).json({ error: 'Invalid or missing amount in request body (must be in pence/cents).' });
  }

  try {
    // Create a PaymentIntent with the order amount and currency
    const paymentIntent = await stripe.paymentIntents.create({
      amount: amount,
      currency: 'gbp',
      automatic_payment_methods: {
        enabled: true, // Let Stripe manage payment method types dynamically
      },
    });

    console.log(`Create PaymentIntent: Success for amount ${amount}, PI ID: ${paymentIntent.id}`);
    res.send({
      clientSecret: paymentIntent.client_secret, // Send the client secret back to the frontend
    });
  } catch (error) {
    console.error('Create PaymentIntent Error:', error.message || error);
    res.status(500).json({ error: 'Failed to create payment intent.', details: error.message });
  }
});


// =============================
// Stripe: Create Checkout Session Endpoint (For Redirect Flow)
// Used by the separate "Credit/Debit Card" button in Payment.js
// Ensure frontend sends { cartItems: [...] } in the request body.
// =============================
app.post('/api/create-checkout-session', async (req, res) => {
  try {
    const { cartItems } = req.body;

    if (!cartItems || !Array.isArray(cartItems) || cartItems.length === 0) {
        console.error('Stripe Checkout: Missing or invalid cart items');
        return res.status(400).json({ error: 'Missing or invalid cart items in request body' });
    }

    console.log(`Stripe Checkout: Received ${cartItems.length} items.`);

    // Dynamically create line_items from cartItems
    const line_items = cartItems.map(item => {
        const unitAmount = Math.round(item.cost * 100); // Price in pence
        if (!item.name || typeof item.cost !== 'number' || unitAmount <= 0) {
            console.error('Stripe Checkout: Invalid item data:', item);
            throw new Error(`Invalid item data found in cart: ${JSON.stringify(item)}`);
        }
        return {
            price_data: {
                currency: 'gbp',
                product_data: {
                    name: item.name,
                    // description: item.description, // Optional
                    // images: item.image ? [item.image] : undefined, // Optional
                },
                unit_amount: unitAmount,
            },
            quantity: item.quantity || 1, // Default quantity to 1 if not provided
        };
    });


    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      mode: 'payment',
      line_items: line_items, // Use dynamic items
      // Use environment-aware redirect URLs and append status query params
      success_url: `${FRONTEND_DOMAIN}/payment?status=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${FRONTEND_DOMAIN}/payment?status=cancel`,
    });

    console.log('Stripe Checkout Session Created:', session.id);
    res.json({ url: session.url }); // Send session URL for redirection
  } catch (error) {
    console.error('Error creating Stripe Checkout Session:', error.message || error);
    res.status(500).json({ error: error.message || 'Failed to create Stripe Checkout session.' });
  }
});


// PayPal integration has been removed


// =============================
// Nodemailer: Send Email Setup & Endpoints
// =============================
// Validate essential SMTP environment variables
if (!process.env.SMTP_HOST || !process.env.SMTP_PORT || !process.env.SMTP_USER || !process.env.SMTP_PASS) {
    console.error("CRITICAL ERROR: Missing required SMTP environment variables (HOST, PORT, USER, PASS). Email functionality will fail.");
    // Consider exiting the process if email is critical: process.exit(1);
}

let transporter;
try {
    transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: parseInt(process.env.SMTP_PORT, 10),
      secure: (parseInt(process.env.SMTP_PORT, 10) === 465), // true for 465, false for others
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
      // Optional: Add debugging
      // logger: true,
      // debug: process.env.NODE_ENV !== 'production', // Only debug in dev
    });

    // Verify SMTP connection on startup
    transporter.verify((error, success) => {
      if (error) {
        console.error('SMTP Connection Error:', error);
        console.log('Email functionality will be disabled until SMTP issues are fixed.');
        transporter = null; // Disable the transporter if verification fails
      } else {
        console.log('SMTP Connection Verified:', success);
      }
    });
} catch (smtpError) {
     console.error("Failed to create Nodemailer transporter:", smtpError);
     // Handle this case - maybe disable email sending?
     transporter = null; // Ensure transporter is null if setup failed
}


// --- 1) Contact Endpoint ---
app.post('/api/contact', async (req, res) => {
  if (!transporter) {
    console.log('Email sending skipped - SMTP not configured properly');
    return res.json({ 
      success: true, 
      warning: 'Your message was received but email notifications are currently disabled. Our team has been notified of this issue.' 
    });
  }
  
  try {
    const { name, email, phone, message } = req.body;
    if (!name || !email || !message) {
      return res.status(400).json({ error: 'Please fill out required fields.' });
    }

    const mailText = `
      Name: ${name}
      Email: ${email}
      Phone: ${phone || 'Not provided'}
      
      Message:
      ${message}
    `;
    
    const info = await transporter.sendMail({
      from: `"Kentech Phones Contact" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      subject: `New Contact Form Message from ${name}`,
      text: mailText,
      replyTo: email
    });
    
    console.log('Contact email sent:', info.messageId);
    res.json({ success: true });
  } catch (err) {
    console.error('Error sending contact email:', err);
    res.status(500).json({ 
      error: 'Failed to send email',
      details: process.env.NODE_ENV !== 'production' ? err.message : undefined
    });
  }
});

// --- 2) Send Confirmation Email (Booking Confirmation) ---
app.post('/api/send-confirmation-email', validateBookingData, async (req, res) => {
  if (!transporter) {
    console.log('Email sending skipped - SMTP not configured properly');
    return res.json({ 
      success: true, 
      warning: 'Your booking was received but email notifications are currently disabled. Please keep your booking reference number.' 
    });
  }
  
  try {
    console.log('Received /api/send-confirmation-email request body:', JSON.stringify(req.body, null, 2));
    const { bookingData, cartItems, totalPrice } = req.body;

    // Add robust validation here (even with middleware)
    if (!bookingData?.name || !bookingData?.email || !bookingData?.address || !Array.isArray(cartItems) || cartItems.length === 0 || typeof totalPrice !== 'number') {
        console.error('Send Confirmation Email: Invalid data received.');
        return res.status(400).json({ error: 'Invalid or incomplete booking data provided.' });
    }

    const formatPrice = (amount) => typeof amount === 'number' ? `£${amount.toFixed(2)}` : 'N/A';

    // Create email content
    const mailText = `
      Booking Information:
      Name: ${bookingData.name}
      Email: ${bookingData.email}
      Phone: ${bookingData.phone || 'Not provided'}
      Address: ${bookingData.address}
      
      Items:
      ${cartItems.map(item => `- ${item.name}: ${formatPrice(item.cost)}`).join('\n')}
      
      Total: ${formatPrice(totalPrice)}
    `;
    
    // Simple HTML version
    const htmlContent = `
      <h2>New Booking Information</h2>
      <p><strong>Name:</strong> ${bookingData.name}</p>
      <p><strong>Email:</strong> ${bookingData.email}</p>
      <p><strong>Phone:</strong> ${bookingData.phone || 'Not provided'}</p>
      <p><strong>Address:</strong> ${bookingData.address}</p>
      
      <h3>Items:</h3>
      <ul>
        ${cartItems.map(item => `<li>${item.name}: ${formatPrice(item.cost)}</li>`).join('')}
      </ul>
      
      <p><strong>Total:</strong> ${formatPrice(totalPrice)}</p>
    `;

    const info = await transporter.sendMail({
      from: `"Kentech Phones Booking" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      cc: bookingData.email, // Send a copy to the customer
      subject: `New Booking Confirmed - ${bookingData.name}`,
      text: mailText,
      html: htmlContent
    });

    console.log('Booking confirmation email sent successfully:', info.messageId);
    res.json({ success: true }); // Only indicate acceptance, not delivery.

  } catch (err) {
    console.error('Error sending confirmation email:', err);
    res.status(500).json({
      error: 'Failed to process confirmation email request.',
      details: process.env.NODE_ENV !== 'production' ? err.message : undefined
    });
  }
});


// --- 3) Complaint Endpoint ---
app.post('/api/complain', async (req, res) => {
  if (!transporter) {
    console.log('Email sending skipped - SMTP not configured properly');
    return res.json({ 
      success: true, 
      warning: 'Your complaint was received but email notifications are currently disabled. Our team will contact you directly.' 
    });
  }
  
  try {
    const { orderNumber, name, email, issueDetails } = req.body;
    if (!orderNumber || !name || !email || !issueDetails) {
      return res.status(400).json({ error: 'Please fill out all fields.' });
    }
    
    const complaintText = `
      Complaint Details:
      Order Number: ${orderNumber}
      Name: ${name}
      Email: ${email}
      
      Issue Details:
      ${issueDetails}
    `;
    
    const htmlContent = `
      <h2>Customer Complaint</h2>
      <p><strong>Order Number:</strong> ${orderNumber}</p>
      <p><strong>Name:</strong> ${name}</p>
      <p><strong>Email:</strong> ${email}</p>
      
      <h3>Issue Details:</h3>
      <p>${issueDetails}</p>
    `;
    
    const mailOptions = {
      from: `"Kentech Phones Complaints" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      subject: `Complaint - Order #${orderNumber}`,
      text: complaintText,
      html: htmlContent,
      replyTo: email
    };
    
    const info = await transporter.sendMail(mailOptions);
    console.log('Complaint email sent:', info.messageId);
    res.json({ success: true });
  } catch (err) {
    console.error('Error sending complaint email:', err);
    res.status(500).json({ 
      error: 'Failed to send complaint',
      details: process.env.NODE_ENV !== 'production' ? err.message : undefined
    });
  }
});


// =============================
// Serve React Build in Production (Essential for deployment)
// =============================
// Check if the NODE_ENV is explicitly 'production'
if (process.env.NODE_ENV === 'production') {
  console.log('Production mode detected: Serving static files from ../frontend/build');
  const buildPath = path.resolve(__dirname, '../frontend/build'); // Use resolve for robustness
  console.log(`Build path resolved to: ${buildPath}`);

  // Verify build directory exists
  if (fs.existsSync(buildPath)) {
      // Serve static files from the React build directory
      app.use(express.static(buildPath));

      // Handle any requests that don't match the API endpoints or static files
      // by sending back the main index.html file (for client-side routing).
      app.get('*', (req, res) => {
        const indexPath = path.resolve(buildPath, 'index.html');
        console.log(`Serving index.html for route: ${req.originalUrl}`);
        res.sendFile(indexPath, (err) => {
            if (err) {
                 console.error('Error sending index.html:', err);
                 res.status(500).send(err);
            }
        });
      });
  } else {
       console.error(`Production mode: Build directory not found at ${buildPath}. Static files will not be served.`);
       // Provide a fallback or warning for unmatched routes in production if build is missing
        app.get('*', (req, res) => {
             res.status(404).send('Frontend build not found. Check server configuration.');
         });
  }
} else {
   console.log(`Development mode detected (NODE_ENV=${process.env.NODE_ENV}). Static file serving for production is disabled.`);
   // Optional: Add a catch-all for development if needed, but usually not necessary
   // as API routes are handled above and frontend is served by its own dev server.
}

// 404 handler for API routes
app.use('/api/*', (req, res) => {
  console.log(`API route not found: ${req.originalUrl}`);
  res.status(404).json({ message: 'API endpoint not found' });
});

// --- Error Handling Middleware (Place Last) ---
app.use((err, req, res, next) => {
    console.error("Unhandled Error:", err.stack || err);
    // Avoid sending stack trace in production
    const message = process.env.NODE_ENV === 'production' ? 'An internal server error occurred.' : err.message || 'Something broke!';
    const details = process.env.NODE_ENV === 'production' ? undefined : err.stack;
    res.status(err.status || 500).json({ error: message, details });
});


// --- Start Server ---
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`-------------------------------------------------------`);
  console.log(`Server listening on port ${PORT}`);
  console.log(`Node environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`Frontend Domain for Redirects: ${FRONTEND_DOMAIN}`);
  console.log(`-------------------------------------------------------`);
});

// Handle server errors
server.on('error', (error) => {
  if (error.code === 'EADDRINUSE') {
    console.error(`Port ${PORT} is already in use`);
  } else {
    console.error('Server error:', error);
  }
  process.exit(1);
});