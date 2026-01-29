# College Feedback System - Vanilla JavaScript

A simple, standalone feedback system with role-based login (Admin, Student, Staff) built with pure HTML, CSS, and JavaScript.

## Features

✅ **Role-based Login System**
- Student: Submit and view feedback
- Staff: View all feedback and statistics
- Admin: Manage users, view all feedback, system statistics

✅ **Student Features**
- Submit feedback with category, rating, and message
- View feedback submission history
- Track feedback status

✅ **Staff Features**
- View all student feedback
- Update feedback status (pending → reviewed → resolved)
- View feedback statistics

✅ **Admin Features**
- Manage all feedback
- Manage user accounts (activate/deactivate)
- System-wide statistics
- Delete feedback

## How to Use

1. **Open the application**
   ```bash
   # Simply open index.html in a web browser
   ```

2. **Login**
   - Select a role (Admin/Student/Staff)
   - Enter any User ID and Password (demo mode - all credentials work)
   - Click Login

3. **Demo Users**
   - Admin ID: `ADMIN001`
   - Staff ID: `STF001`
   - Student ID: `STU001`
   - Any password works in demo mode

## File Structure

```
01-vanilla/
├── index.html      # Main HTML structure
├── styles.css      # Styling
└── script.js       # JavaScript logic
```

## Data Storage

- All data is stored in browser's **localStorage**
- Data persists across browser sessions
- Clear browser storage to reset all data

## Features by Role

### Student
- Submit feedback with:
  - Subject
  - Category (Academic, Infrastructure, Faculty, Other)
  - Rating (1-5 stars)
  - Detailed message
- View personal feedback submissions
- Track feedback status

### Staff
- View all student feedback
- Update feedback status
- Generate statistics:
  - Total feedback count
  - Average rating
  - Feedback by category

### Admin
- Full access to all feedback
- Manage user accounts:
  - Activate/Deactivate users
  - View user list with status
- System statistics
- Delete feedback entries

## Browser Compatibility

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## No Installation Required

Just open `index.html` in any modern web browser. No server, database, or dependencies needed!
