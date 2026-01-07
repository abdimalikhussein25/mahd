# Quick Setup Guide

## Step-by-Step Setup Instructions

### 1. Start MySQL Database (Docker)

```bash
docker-compose up -d
```

Wait a few seconds for MySQL to initialize. Check status:
```bash
docker-compose ps
```

### 2. Backend Setup

```bash
cd backend
npm install
cp env.example .env
npm run dev
```

The backend will start on `http://localhost:5000`

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

The frontend will start on `http://localhost:5173`

### 4. Create Admin User

Once both servers are running, create an admin user:

**Using curl:**
```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

**Or using your browser:**
1. Open browser developer tools (F12)
2. Go to Console tab
3. Run:
```javascript
fetch('http://localhost:5000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    username: 'admin',
    email: 'admin@example.com',
    password: 'admin123'
  })
}).then(r => r.json()).then(console.log)
```

### 5. Login to Admin Panel

1. Go to `http://localhost:5173/admin/login`
2. Use the credentials you just created
3. You'll be redirected to the dashboard

### 6. Create Your First Category

1. In the admin dashboard, click "Categories"
2. Click "Add Category"
3. Enter a category name (e.g., "Technology")
4. Click "Create Category"

### 7. Create Your First Post

1. In the admin dashboard, click "Create Post"
2. Fill in the form:
   - Title
   - Select category
   - Content
   - (Optional) Upload an image
   - Check "Publish immediately"
3. Click "Create Post"

## Troubleshooting

### Database Connection Error

If you see "Unable to connect to database":
1. Check Docker is running: `docker ps`
2. Check MySQL container: `docker-compose ps`
3. Verify MySQL is ready: `docker-compose logs mysql`

### Port Already in Use

If port 5000 or 5173 is already in use:
- Backend: Change `PORT` in `backend/.env`
- Frontend: Vite will automatically use the next available port

### CORS Errors

Make sure `FRONTEND_URL` in `backend/.env` matches your frontend URL (default: `http://localhost:5173`)

## Next Steps

- Customize the blog design
- Add more categories and posts
- Configure email for contact form (backend integration needed)
- Deploy to production

Enjoy your blog! 🎉