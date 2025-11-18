# Kentech Phones - Quick Deployment Checklist

## Pre-Deployment
- [ ] DNS configured for kentechphonesandrepairs.co.uk → 138.68.184.53
- [ ] Email account created: support@kentechphonesandrepairs.co.uk
- [ ] Backup current mern-website installation
- [ ] Frontend build completed successfully

## File Transfer
- [ ] Upload project files to VPS (excluding node_modules)
- [ ] Upload frontend/build directory
- [ ] Verify files transferred correctly

## VPS Setup
- [ ] Install backend dependencies (`npm install`)
- [ ] Update `.env` file with production values
- [ ] Update MongoDB settings (run init-settings.js or manual update)
- [ ] Test backend locally (port 5000)

## Web Server
- [ ] Configure Nginx for new domain
- [ ] Test Nginx configuration (`nginx -t`)
- [ ] Reload Nginx
- [ ] Obtain SSL certificate (certbot)
- [ ] Verify HTTPS redirect works

## Process Management
- [ ] Stop old PM2 processes
- [ ] Start new application with PM2
- [ ] Save PM2 configuration
- [ ] Verify PM2 auto-restart on boot

## Testing
- [ ] Website loads at https://kentechphonesandrepairs.co.uk
- [ ] Branding shows "Kentech Phones"
- [ ] Premium Royal Blue & Silver theme active
- [ ] All pages load correctly
- [ ] Contact form sends emails
- [ ] Admin login works
- [ ] Admin dashboard shows correct settings
- [ ] Device selection and booking flow works
- [ ] Payment integration functional

## Post-Deployment
- [ ] Monitor PM2 logs for errors
- [ ] Check Nginx access/error logs
- [ ] Test all major features
- [ ] Verify email notifications
- [ ] Remove old installation
- [ ] Document any custom changes

## Rollback Plan (If Needed)
1. Stop new application: `pm2 stop kentechphones`
2. Restore backup: `tar -xzf mern-website-backup-*.tar.gz`
3. Start old application: `pm2 start mern-website/backend/server.js`
4. Revert Nginx config
5. Reload Nginx: `sudo systemctl reload nginx`

## Quick Commands

```bash
# SSH to VPS
ssh daniel@138.68.184.53

# Check application status
pm2 status
pm2 logs kentechphones

# Check web server
sudo systemctl status nginx
sudo nginx -t

# Check database
sudo systemctl status mongod

# Restart services
pm2 restart kentechphones
sudo systemctl reload nginx
sudo systemctl restart mongod

# View logs
pm2 logs kentechphones --lines 50
sudo tail -f /var/log/nginx/error.log
```

## Emergency Contacts
- **Developer**: Softeefi (https://softeefi.co.uk)
- **Hosting**: DigitalOcean (VPS at 138.68.184.53)
- **Domain**: Update DNS at your domain registrar
