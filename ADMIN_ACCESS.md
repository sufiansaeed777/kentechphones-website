# Admin Access

## Default Admin Credentials
- **Username:** admin
- **Password:** admin123

## Creating Admin User

If the admin user doesn't exist, run the seed script:

```bash
cd backend
node data/seedAdmin.js
```

## Accessing Admin Panel

1. Navigate to `/admin/login` in your browser
2. Enter the admin credentials
3. You will be redirected to the admin dashboard

## Admin Features

- **Dashboard**: View statistics for devices, repairs, and categories
- **Manage Devices**: Add, edit, or delete devices (phones, tablets, watches, consoles)
- **Manage Repairs**: Add, edit, or delete repair types and pricing
- **Settings**: Update site settings like contact info and branding

## Security Notes

- Change the default admin password after first login
- The admin token expires after 24 hours
- All admin routes are protected by JWT authentication