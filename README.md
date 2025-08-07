# RuralConnect - Mini Full-Stack Web App

A platform helping rural communities easily find and access essential products like groceries, medicines, and other services.

## 🚀 Tech Stack

**Frontend:**
- React.js with TypeScript
- React Router for navigation
- Axios for API calls
- CSS3 for responsive design

**Backend:**
- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing

## 📋 Features Implemented

### ✅ Homepage UI (Frontend)
- **Navbar**: Logo, Home, Services, Products, Contact navigation
- **Hero Section**: Attractive landing section with call-to-action
- **Our Services**: 5 services with icons and descriptions
  - Grocery Delivery 🛒
  - Medicine Supply 💊
  - Farm Equipment 🚜
  - Mobile Banking 💳
  - Educational Resources 📚
- **Available Products**: 8+ products with names, prices, and icons
- **News & Updates**: 3 relevant rural community news headlines
- **Contact Us**: Address, helpline, and contact form
- **Responsive Design**: Works on mobile and desktop

### ✅ User Features (Frontend + Backend)
- **Signup/Login Flow**: Complete authentication system
- **User Database**: MongoDB storage for user data
- **User Dashboard**: 
  - Welcome message with user name
  - List of existing bookings/orders
  - Profile editing functionality

### ✅ Backend API Endpoints
- `GET /api/services` - List of service types
- `GET /api/products` - List of products with details
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `GET /api/news` - Return news headlines
- `POST /api/contact` - Store contact form submissions
- `GET /api/bookings` - Get user bookings
- `POST /api/bookings` - Create new booking

### ✅ Booking & Extra Features
- **Service Booking**: Add products to cart functionality
- **Database Storage**: Bookings saved and displayed on dashboard
- **Product Search**: Search/filter bar for products
- **User Profile Edit**: Update display name and phone number

## 🛠️ How to Run Locally

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- Git

### Quick Start (Recommended)
1. Install all dependencies:
   ```bash
   npm run install-deps
   ```

2. Install concurrently for running both servers:
   ```bash
   npm install concurrently
   ```

3. Start MongoDB service on your system

4. Run both frontend and backend simultaneously:
   ```bash
   npm run dev
   ```
   - Backend API: http://localhost:5000
   - Frontend: http://localhost:3000

### Manual Setup (Alternative)

#### Backend Setup
1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file with:
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/rural-platform
   JWT_SECRET=your-secret-key-here
   ```

4. Run the backend server:
   ```bash
   npm run dev
   ```

#### Frontend Setup
1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the React development server:
   ```bash
   npm start
   ```

## 🔐 Demo Login
You can register a new account or use these test credentials:
- **Email**: test@example.com
- **Password**: password123

(Note: You'll need to register this account first through the registration form)

## 📱 Key Features Walkthrough

1. **Homepage**: Browse services, products, and news
2. **Search**: Use the search bar to find specific products
3. **Cart**: Add products to cart (visible on right side when items added)
4. **Authentication**: Register/Login to access user features
5. **Dashboard**: View profile, edit details, and see order history
6. **Checkout**: Place orders (requires login)
7. **Contact**: Submit inquiries through contact form

## 🎯 Project Structure

```
rural-platform/
├── backend/
│   ├── models/          # MongoDB schemas
│   ├── routes/          # API endpoints
│   ├── middleware/      # Authentication middleware
│   └── server.js        # Main server file
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React context
│   │   └── services/    # API service layer
│   └── public/          # Static assets
└── README.md
```

## 🌐 Deployment Ready

The application is structured for easy deployment:
- **Frontend**: Can be deployed to Vercel, Netlify
- **Backend**: Can be deployed to Render, Heroku
- **Database**: MongoDB Atlas for cloud database

## 📝 Additional Notes

- All forms include proper validation
- Error handling implemented throughout
- Responsive design works on all screen sizes
- Clean, maintainable code structure
- RESTful API design principles followed

## 🤝 Contributing

This is an assignment project. For any questions or improvements, please contact the developer.

---

**Developed for Rural Community Platform Assignment**  
**Deadline**: August 7, 2025