# Blog Website - Full Stack Application

A complete, production-ready blog website built with React, Node.js, Express, and MySQL.

## 🚀 Features

- **Frontend**: React with Vite, React Router, Tailwind CSS
- **Backend**: Node.js + Express.js
- **Database**: MySQL (running in Docker)
- **Authentication**: JWT-based authentication
- **Admin Dashboard**: Full CRUD operations for blog posts and categories
- **Image Upload**: Multer for handling image uploads
- **Responsive Design**: Mobile and desktop friendly

## 📁 Project Structure

```
mahd/
├── backend/
│   ├── config/
│   │   └── database.js          # Database configuration
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── postController.js    # Blog post operations
│   │   └── categoryController.js # Category operations
│   ├── middleware/
│   │   ├── auth.js              # JWT authentication middleware
│   │   ├── errorHandler.js      # Global error handler
│   │   └── upload.js            # Multer configuration
│   ├── models/
│   │   ├── User.js              # User model
│   │   ├── Post.js              # Post model
│   │   └── Category.js          # Category model
│   ├── routes/
│   │   ├── auth.js              # Auth routes
│   │   ├── posts.js             # Post routes
│   │   └── categories.js        # Category routes
│   ├── uploads/                 # Uploaded images directory
│   ├── server.js                # Express server entry point
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx       # Main layout component
│   │   │   └── ProtectedRoute.jsx # Route protection
│   │   ├── context/
│   │   │   └── AuthContext.jsx  # Authentication context
│   │   ├── pages/
│   │   │   ├── Home.jsx         # Home page
│   │   │   ├── Post.jsx         # Single post page
│   │   │   ├── Categories.jsx   # Categories page
│   │   │   ├── About.jsx        # About page
│   │   │   ├── Contact.jsx      # Contact page
│   │   │   └── admin/
│   │   │       ├── Login.jsx    # Admin login
│   │   │       ├── Dashboard.jsx # Admin dashboard
│   │   │       ├── PostForm.jsx # Create/Edit post
│   │   │       ├── Categories.jsx # Category management
│   │   │       └── AdminLayout.jsx # Admin layout
│   │   ├── services/
│   │   │   └── api.js           # API service layer
│   │   ├── App.jsx              # Main app component
│   │   └── main.jsx             # React entry point
│   └── package.json
│
├── docker-compose.yml           # Docker configuration for MySQL
└── README.md
```

## 🛠️ Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Docker and Docker Compose

## 📦 Installation & Setup

### 1. Clone the repository

```bash
git clone <repository-url>
cd mahd
```

### 2. Start MySQL Database (Docker)

```bash
docker-compose up -d
```

This will start MySQL on port 3306 with:
- Database: `blog_db`
- Root password: `rootpassword`
- User: `bloguser`
- Password: `blogpassword`

### 3. Backend Setup

```bash
cd backend

# Install dependencies
npm install

# Copy environment file
cp env.example .env

# Edit .env file with your configuration (optional, defaults work with docker-compose)
# PORT=5000
# DB_HOST=localhost
# DB_PORT=3306
# DB_USER=root
# DB_PASSWORD=rootpassword
# DB_NAME=blog_db
# JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
# FRONTEND_URL=http://localhost:5173

# Start backend server (development)
npm run dev

# Or start in production mode
npm start
```

The backend server will run on `http://localhost:5000`

### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Copy environment file
cp .env.example .env

# Edit .env file (optional, defaults to http://localhost:5000/api)
# VITE_API_URL=http://localhost:5000/api

# Start development server
npm run dev
```

The frontend will run on `http://localhost:5173`

### 5. Create Admin User

Once both servers are running, you can create an admin user by making a POST request to the register endpoint:

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "admin",
    "email": "admin@example.com",
    "password": "admin123"
  }'
```

Or use any API client (Postman, Insomnia, etc.)

## 🎯 API Endpoints

### Authentication

- `POST /api/auth/register` - Register new admin user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Posts

- `GET /api/posts` - Get all posts (with pagination, search, category filter)
- `GET /api/posts/:slug` - Get post by slug
- `GET /api/posts/id/:id` - Get post by ID (Admin only)
- `POST /api/posts` - Create new post (Admin only)
- `PUT /api/posts/:id` - Update post (Admin only)
- `DELETE /api/posts/:id` - Delete post (Admin only)

### Categories

- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (Admin only)
- `DELETE /api/categories/:id` - Delete category (Admin only)

### Query Parameters

**GET /api/posts:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term (searches in title)
- `category` - Category slug (filters by category)

**Example:**
```
GET /api/posts?page=1&limit=10&search=react&category=technology
```

## 📝 Frontend Pages

### Public Pages

- `/` - Home page with all blog posts
- `/post/:slug` - Single blog post page
- `/categories` - Categories page with filtering
- `/about` - About page
- `/contact` - Contact page

### Admin Pages (Protected)

- `/admin/login` - Admin login page
- `/admin/dashboard` - Admin dashboard
- `/admin/posts/create` - Create new post
- `/admin/posts/edit/:id` - Edit existing post
- `/admin/categories` - Manage categories

## 🔒 Authentication

The application uses JWT (JSON Web Tokens) for authentication. When a user logs in:

1. Server validates credentials
2. Server returns a JWT token
3. Frontend stores the token in localStorage
4. Token is sent in the `Authorization` header for protected routes: `Bearer <token>`

Protected routes are secured using the `authenticate` middleware, and admin-only routes use both `authenticate` and `isAdmin` middleware.

## 🗄️ Database Models

### User
- `id` (Primary Key)
- `username` (Unique)
- `email` (Unique)
- `password` (Hashed with bcrypt)
- `role` (enum: 'admin', 'user')
- `createdAt`, `updatedAt`

### Category
- `id` (Primary Key)
- `name` (Unique)
- `slug` (Unique, auto-generated)
- `description`
- `createdAt`, `updatedAt`

### Post
- `id` (Primary Key)
- `title`
- `slug` (Unique, auto-generated)
- `content`
- `excerpt`
- `image` (Path to uploaded image)
- `categoryId` (Foreign Key to Category)
- `authorId` (Foreign Key to User)
- `published` (Boolean)
- `createdAt`, `updatedAt`

## 🖼️ Image Upload

Images are uploaded using Multer and stored in the `backend/uploads/` directory. The API accepts:
- Formats: JPEG, JPG, PNG, GIF, WEBP
- Max size: 5MB (configurable)

Images are served statically at `/uploads/:filename`

## 🚢 Deployment

### Backend Deployment

1. Set environment variables on your hosting platform
2. Make sure `UPLOAD_DIR` is writable
3. Use a process manager like PM2: `pm2 start server.js`
4. Use a reverse proxy (nginx) for production

### Frontend Deployment

1. Build the frontend: `npm run build`
2. Deploy the `dist` folder to a static hosting service (Vercel, Netlify, etc.)
3. Update `VITE_API_URL` in production environment

### Database

For production, use a managed MySQL service (AWS RDS, DigitalOcean, etc.) instead of Docker.

## 🧪 Testing

To test the API endpoints, you can use:

- **Postman** - Import the endpoints
- **curl** - Command line tool
- **Frontend** - Use the admin dashboard

## 📚 Technologies Used

- **Frontend:**
  - React 19
  - React Router DOM
  - Axios
  - Tailwind CSS
  - Vite

- **Backend:**
  - Node.js
  - Express.js
  - Sequelize ORM
  - MySQL2
  - JWT
  - bcryptjs
  - Multer
  - express-validator

- **Database:**
  - MySQL 8.0
  - Docker

## 🔧 Troubleshooting

### Database Connection Issues

1. Make sure Docker is running: `docker ps`
2. Check MySQL container: `docker-compose ps`
3. Verify credentials in `.env` match `docker-compose.yml`

### CORS Errors

- Make sure `FRONTEND_URL` in backend `.env` matches your frontend URL
- Default is `http://localhost:5173`

### Image Upload Issues

- Ensure `backend/uploads` directory exists
- Check file permissions
- Verify `MAX_FILE_SIZE` in `.env`

## 📄 License

This project is open source and available for educational purposes.

## 👤 Author

Built as a complete full-stack blog application demonstration.

---

**Happy Coding! 🎉**