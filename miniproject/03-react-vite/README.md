# College Feedback System - React + Vite Frontend

A modern, responsive React frontend for the College Feedback System with Vite build tool. Integrates with the Node.js backend API.

## Features

✅ **Modern React Setup with Vite**
- Fast development server with HMR (Hot Module Replacement)
- Optimized production build
- Lightning-fast builds

✅ **Role-Based Dashboards**
- Student Dashboard
- Staff Dashboard
- Admin Dashboard

✅ **Authentication**
- Login/Register with different roles
- JWT token management
- Protected routes

✅ **Student Features**
- Submit feedback with category, rating, and message
- View personal feedback submissions
- Track feedback status

✅ **Staff Features**
- View all student feedback
- Update feedback status
- Generate statistics and reports

✅ **Admin Features**
- Manage all feedback
- Manage user accounts
- System-wide statistics
- Delete feedback

## Installation

1. **Install dependencies**
   ```bash
   npm install
   # or
   pnpm install
   # or
   yarn install
   ```

2. **Configure API endpoint**
   Edit `src/api/index.js` and update the API base URL if needed:
   ```javascript
   const API = axios.create({
     baseURL: 'http://localhost:5000/api'  // Update this if backend is on different port
   });
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

   The application will open at `http://localhost:3000`

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Project Structure

```
03-react-vite/
├── src/
│   ├── components/
│   │   ├── Auth.jsx                  # Login/Register component
│   │   ├── Auth.css
│   │   ├── StudentDashboard.jsx
│   │   ├── StaffDashboard.jsx
│   │   ├── AdminDashboard.jsx
│   │   └── Dashboard.css
│   ├── api/
│   │   └── index.js                  # API service with axios
│   ├── App.jsx                       # Main app component
│   ├── main.jsx                      # Entry point
│   ├── index.css                     # Global styles
│   └── App.css
├── index.html                        # HTML template
├── package.json
├── vite.config.js                    # Vite configuration
└── README.md
```

## How to Use

### 1. Start Backend Server
```bash
cd ../02-backend
npm install
npm start
```

### 2. Start Frontend
```bash
cd ../03-react-vite
npm install
npm run dev
```

### 3. Login to Application
- Open `http://localhost:3000` in browser
- Select a role (Admin, Student, or Staff)
- Register a new account or login

### 4. Use the Application

**As a Student:**
- Submit feedback with subject, category, rating, and message
- View your feedback submissions and their status

**As Staff:**
- View all student feedback
- Update feedback status (Pending → Reviewed → Resolved)
- View statistics on feedback by category and average ratings

**As Admin:**
- Full access to all feedback
- Manage user accounts (activate/deactivate)
- View comprehensive system statistics
- Delete feedback entries

## Component Details

### Auth.jsx
- Login and registration form
- Role selection (Admin, Student, Staff)
- Token management
- Redirects to appropriate dashboard after login

### StudentDashboard.jsx
- Submit feedback form
- View personal feedback history
- Track feedback status

### StaffDashboard.jsx
- View all feedback from students
- Update feedback status
- Display feedback statistics
- Filter by category and status

### AdminDashboard.jsx
- Full feedback management
- User management interface
- System statistics
- Delete feedback capability
- Activate/deactivate users

## API Integration

The application communicates with the backend API using axios:

```javascript
// Authentication
POST   /api/auth/register
POST   /api/auth/login
GET    /api/auth/profile
GET    /api/auth/users
PUT    /api/auth/users/:id/toggle-status

// Feedback
POST   /api/feedback/submit
GET    /api/feedback/my-feedback
GET    /api/feedback/all
PUT    /api/feedback/:id/status
GET    /api/feedback/stats
DELETE /api/feedback/:id
```

## Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Axios** - HTTP client
- **CSS 3** - Styling
- **JavaScript ES6+** - Programming language

## State Management

The application uses React's built-in `useState` hook for state management:
- User authentication state
- Form data
- API response data
- Loading states
- Error messages

## Styling

- Modern gradient UI with Tailwind-inspired design
- Responsive design for mobile and desktop
- Smooth animations and transitions
- Professional color scheme (purple/blue gradients)

## Features Highlights

### Responsive Design
- Works on desktop, tablet, and mobile
- Flexbox-based layouts
- Mobile-friendly navigation

### User Experience
- Real-time form validation
- Loading indicators
- Error handling with user messages
- Success notifications
- Smooth page transitions

### Security
- JWT token stored in localStorage
- Protected API requests with Authorization header
- Role-based route access
- Automatic logout on token expiration

## Development Tips

### Hot Module Replacement (HMR)
Changes to files automatically refresh the browser during development.

### Debugging
- Use React Developer Tools browser extension
- Check Network tab for API calls
- Use browser console for JavaScript errors

### Building for Production
```bash
npm run build
```

This creates an optimized build in the `dist/` folder ready for deployment.

## Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag and drop the dist folder to Netlify
```

### Deploy to GitHub Pages
```bash
npm run build
# Push dist folder contents to gh-pages branch
```

## Environment Variables

Create a `.env` file if you need custom configuration:
```
VITE_API_URL=http://localhost:5000/api
```

Then use in code:
```javascript
const API_URL = import.meta.env.VITE_API_URL;
```

## Troubleshooting

**API Connection Error**
- Ensure backend is running on `http://localhost:5000`
- Check CORS settings in backend
- Verify API base URL in `src/api/index.js`

**Port 3000 Already in Use**
```bash
npm run dev -- --port 3001
```

**Build Errors**
- Clear node_modules: `rm -rf node_modules`
- Reinstall: `npm install`
- Clear cache: `npm cache clean --force`

## Performance

- Vite provides instant server startup
- Lightning-fast HMR for React components
- Optimized production build with code splitting
- Tree-shaking for unused code removal

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

1. Create a feature branch
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT

---

**Next Steps:**
1. Start the backend server first (02-backend)
2. Then start this React development server
3. Open `http://localhost:3000` in your browser
4. Create an account or login to start using the feedback system
