# Production Troubleshooting Guide

## Issue: Devices not displaying on live website

### Root Causes:
1. **MongoDB Connection**: Production is trying to connect to localhost MongoDB
2. **Database Seeding**: Production database might not have device data
3. **API Endpoints**: Need to verify API calls are reaching the backend

### Steps to Fix on VPS:

#### 1. Check MongoDB Status on VPS
```bash
# SSH into your VPS
ssh your-user@your-vps-ip

# Check if MongoDB is running
sudo systemctl status mongod

# If not running, start it
sudo systemctl start mongod
sudo systemctl enable mongod
```

#### 2. Verify Database Has Data
```bash
# Connect to MongoDB
mongo

# Switch to your database
use DanielDB

# Check if collections have data
db.phones.count()
db.tablets.count()
db.watches.count()
db.consoles.count()

# If counts are 0, you need to seed the database
```

#### 3. Seed the Database (if empty)
```bash
# Navigate to your backend directory
cd /path/to/your/mern-website/backend

# Run seed scripts
node data/seedPhones.js
node data/seedTablets.js
node data/seedWatches.js
node data/seedConsoles.js
node data/seedAdmin.js
```

#### 4. Update Environment Variables on VPS
```bash
# Edit the .env file on your VPS
nano /path/to/your/mern-website/backend/.env

# Make sure it contains:
MONGO_URI=mongodb://localhost:27017/DanielDB
NODE_ENV=production
# ... other variables
```

#### 5. Check Backend Logs
```bash
# If using PM2
pm2 logs

# If using systemd
sudo journalctl -u your-app-name -f

# Check for database connection errors
```

#### 6. Test API Endpoints
```bash
# From your VPS, test if API is working
curl http://localhost:5000/api/phones
curl http://localhost:5000/api/tablets

# From outside, test your domain
curl https://danielrepairs.co.uk/api/phones
```

#### 7. Verify Nginx Configuration
```bash
# Check nginx config
sudo nano /etc/nginx/sites-available/default

# Should have something like:
location /api {
    proxy_pass http://localhost:5000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
}

# Test and reload nginx
sudo nginx -t
sudo systemctl reload nginx
```

#### 8. Check Frontend Build
```bash
# Make sure frontend is built with production settings
cd /path/to/your/mern-website/frontend
npm run build

# Copy build to backend if needed
cp -r build/* ../backend/frontend/build/
```

#### 9. Debug in Browser
1. Open browser developer tools (F12)
2. Go to Network tab
3. Visit https://danielrepairs.co.uk
4. Look for failed API calls to `/api/phones`, etc.
5. Check Console for JavaScript errors

### Quick Fix Script
Create this script on your VPS as `fix-devices.sh`:
```bash
#!/bin/bash
echo "Checking MongoDB..."
sudo systemctl status mongod

echo "Checking database content..."
mongo DanielDB --eval "db.phones.count()"

echo "Checking API..."
curl -s http://localhost:5000/api/phones | head -20

echo "Checking PM2 processes..."
pm2 list

echo "Recent logs..."
pm2 logs --lines 20
```

### Common Issues:
1. **CORS errors**: Backend might need to allow your domain
2. **MongoDB not installed**: Install with `sudo apt install mongodb`
3. **Port 5000 blocked**: Check firewall settings
4. **PM2 not running**: `pm2 start backend/server.js --name "daniel-repairs"`
5. **Wrong Node version**: Use Node 14+ for compatibility

### To Apply Fix:
1. SSH into your VPS
2. Follow steps above to identify the issue
3. Most likely you need to:
   - Ensure MongoDB is running
   - Seed the database with device data
   - Check that backend is running on port 5000
   - Verify nginx is proxying /api requests correctly