# Setup Instructions & Troubleshooting

## Current Issues Fixed

### 1. Port Conflict (Port 5000)
Port 5000 is being used by Apple's AirPlay service on macOS. The backend has been configured to use **port 5001** instead.

### 2. Environment Files
- Backend `.env` file created (using port 5001)
- Frontend needs `.env` file with `VITE_API_URL=http://localhost:5001/api`

## Quick Setup Steps

### Step 1: Start MySQL Database
```bash
cd /Users/dalbil/Documents/mahd
docker-compose up -d
```

Wait for MySQL to be ready (about 10-20 seconds).

### Step 2: Create Frontend .env File
```bash
cd frontend
echo "VITE_API_URL=http://localhost:5001/api" > .env
```

### Step 3: Start Backend Server
```bash
cd backend
npm install  # If you haven't already
npm run dev
```

The backend should start on `http://localhost:5001`

### Step 4: Start Frontend Server
```bash
cd frontend
npm install  # If you haven't already
npm run dev
```

### Step 5: Admin User (Already Created! ✅)

An admin user has already been created for you using the script `backend/create-admin.js`.

**Admin Login Credentials:**
- **Email:** admin@example.com
- **Password:** admin123
- **Username:** admin

**To create additional admin users**, you can use:
```bash
cd backend
node create-admin.js [username] [email] [password]
```

**To list all users:**
```bash
cd backend
node list-users.js
```

## Login Credentials

After registering, use these credentials to login at `http://localhost:5173/admin/login`:
- **Email:** admin@example.com (or whatever email you used)
- **Password:** admin123 (or whatever password you used)

## Verify Everything Works

1. Check backend health: `curl http://localhost:5001/api/health`
2. Check posts API: `curl http://localhost:5001/api/posts`
3. Visit frontend: `http://localhost:5173`

## Database Credentials (for Adminer)

Access Adminer at `http://localhost:8080`:
- **System:** MySQL
- **Server:** mysql
- **Username:** root
- **Password:** rootpassword
- **Database:** blog_db

Or using the blog user:
- **Username:** bloguser
- **Password:** blogpassword

## Troubleshooting

### "Failed to load posts" Error
1. Make sure backend is running on port 5001
2. Make sure MySQL Docker container is running: `docker ps`
3. Check backend logs for database connection errors
4. Verify frontend `.env` has `VITE_API_URL=http://localhost:5001/api`

### Port Already in Use
If port 5001 is also in use, edit `backend/.env` and change `PORT=5001` to another port (e.g., `PORT=3001`), then update frontend `.env` accordingly.

### Database Connection Issues
1. Make sure Docker is running: `docker ps`
2. Check MySQL container: `docker-compose ps`
3. Restart MySQL: `docker-compose restart mysql`
4. Check database credentials in `backend/.env`
