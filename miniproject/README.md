# College Feedback System - Complete Project

A comprehensive college feedback management system with **three different implementations**:

1. **Vanilla JavaScript** (Standalone - No dependencies)
2. **Node.js + Express + MongoDB** (Full-stack backend)
3. **React + Vite** (Modern frontend)

## 🎯 Project Overview

This system allows colleges to collect, manage, and analyze student feedback efficiently with role-based access control for **Students**, **Staff**, and **Admins**.

## 📁 Project Structure

```
miniproject/
├── 01-vanilla/                    # Pure HTML/CSS/JavaScript
│   ├── index.html
│   ├── styles.css
│   ├── script.js
│   └── README.md
│
├── 02-backend/                    # Node.js + Express + MongoDB
│   ├── models/
│   ├── controllers/
│   ├── routes/
│   ├── middleware/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── README.md
│
├── 03-react-vite/                 # React + Vite Frontend
│   ├── src/
│   │   ├── components/
│   │   ├── api/
│   │   └── App.jsx
│   ├── index.html
│   ├── vite.config.js
│   ├── package.json
│   └── README.md
│
└── README.md                      # This file
```

## 🚀 Quick Start

### Option 1: Vanilla JavaScript (Easiest)

```bash
# No installation needed!
# Just open 01-vanilla/index.html in your browser
```

**Features:**
- No server required
- No database needed
- Works offline
- Data stored in browser
- Perfect for quick demos

### Option 2: Full Backend Setup

**Start Backend:**
```bash
cd 02-backend
npm install
npm start
# Backend runs on http://localhost:5000
```

**Start Frontend (React):**
```bash
cd ../03-react-vite
npm install
npm run dev
# Frontend runs on http://localhost:3000
```

**Requirements:**
- Node.js (v14+)
- MongoDB (running locally)
- npm or pnpm

## 👥 Role-Based Features

### Student Dashboard
✅ Submit feedback with ratings and categories
✅ View personal feedback history
✅ Track feedback status

### Staff Dashboard
✅ View all student feedback
✅ Update feedback status
✅ Generate statistics

### Admin Dashboard
✅ Full system access
✅ Manage users (activate/deactivate)
✅ System-wide statistics
✅ Delete feedback

## 📊 Key Features

### Authentication
- Role-based login (Admin, Student, Staff)
- Secure password handling
- JWT tokens (backend only)

### Feedback Management
- Submit feedback with:
  - Subject
  - Category (Academic, Infrastructure, Faculty, Other)
  - Rating (1-5 stars)
  - Detailed message
- Status tracking (Pending, Reviewed, Resolved)
- Full CRUD operations

### Reporting & Analytics
- Total feedback count
- Average rating calculation
- Feedback by category
- Status distribution

## 🔧 Technology Stack

### Option 1: Vanilla
- HTML5
- CSS3
- JavaScript (ES6+)
- LocalStorage

### Option 2: Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication

### Option 3: Frontend
- React 18
- Vite
- Axios
- Modern CSS3

## 📝 Demo Credentials

### Vanilla & React Frontend
- **Admin ID:** ADMIN001 (any password)
- **Staff ID:** STF001 (any password)
- **Student ID:** STU001 (any password)
- Demo mode: Any ID and password work

### Backend (MongoDB)
Must register or use default seed data after starting server.

## 🎨 UI Features

- **Modern Design**: Gradient backgrounds with purple/blue theme
- **Responsive Layout**: Works on desktop, tablet, and mobile
- **Smooth Animations**: Transitions and hover effects
- **User-Friendly**: Intuitive navigation and clear actions
- **Dark/Light**: Professional color schemes

## 🔐 Security Features

- Password hashing (bcryptjs)
- JWT authentication
- Role-based access control
- Protected API endpoints
- CORS enabled

## 📦 Installation & Setup

### Vanilla JavaScript
```bash
# No installation required
# Open 01-vanilla/index.html in browser
```

### Backend Setup
```bash
cd 02-backend
npm install
# Edit .env with MongoDB connection string
npm start
```

### React Frontend Setup
```bash
cd 03-react-vite
npm install
npm run dev
```

## 🌐 API Documentation

Detailed API documentation available in [02-backend/README.md](02-backend/README.md)

### Key Endpoints
```
Authentication:
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile

Feedback:
POST   /api/feedback/submit
GET    /api/feedback/my-feedback
GET    /api/feedback/all
PUT    /api/feedback/:id/status
```

## 💾 Data Storage

### Vanilla
- Browser LocalStorage
- Data persists across sessions
- Clear browser data to reset

### Backend
- MongoDB Atlas or local MongoDB
- Persistent data storage
- Scalable architecture

## 🎓 Use Cases

✅ College feedback collection
✅ Staff performance evaluation
✅ Infrastructure improvement tracking
✅ Academic quality assessment
✅ Student satisfaction surveys

## 📊 Statistics & Reporting

- Total feedback submissions
- Average satisfaction rating
- Feedback by category distribution
- Status breakdown (Pending/Reviewed/Resolved)
- User management statistics

## 🚀 Deployment

### Vanilla
- Upload to any static hosting (Netlify, GitHub Pages, etc.)

### Backend
- Deploy to Heroku, Railway, AWS, DigitalOcean
- Update MongoDB connection string
- Configure environment variables

### Frontend
- Deploy to Vercel, Netlify, GitHub Pages
- Update API base URL for production

## 📖 Documentation

Each folder contains detailed README:
- [01-vanilla/README.md](01-vanilla/README.md)
- [02-backend/README.md](02-backend/README.md)
- [03-react-vite/README.md](03-react-vite/README.md)

## 🐛 Troubleshooting

**MongoDB Connection Error**
- Ensure MongoDB is running
- Check connection string in .env

**API Not Responding**
- Verify backend server is running
- Check CORS settings
- Inspect network requests in browser DevTools

**Port Already in Use**
- Change port in configuration
- Kill process using the port

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License - Feel free to use for personal or commercial projects

## 🎯 Next Steps

1. **Try Vanilla Version First** (01-vanilla) - Get a feel for the UI
2. **Setup Backend** (02-backend) - For production use
3. **Use React Frontend** (03-react-vite) - For scalability

## 📞 Support

For issues, questions, or suggestions:
- Check README files in each folder
- Review code comments
- Examine error messages in browser console

---

**Created:** January 2026
**Version:** 1.0.0
**Status:** Complete and Ready to Use ✅
