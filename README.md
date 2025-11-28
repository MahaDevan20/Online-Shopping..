# E-Commerce Store - Amazon from Meesho

A modern, responsive e-commerce web application built with HTML, CSS, and JavaScript. This application runs entirely in the browser using localStorage for user authentication and data persistence.

## 📋 Features

### User Management

- **User Registration** - Create new accounts with username, email, and password
- **User Login** - Secure login with email and password validation
- **User Profile** - Edit username and change password
- **User Authentication** - Session management using localStorage
- **Demo Accounts** - Pre-loaded demo accounts for testing

### Shopping Features

- **Product Catalog** - Browse 16 products across 3 categories
- **Category Filtering** - Filter products by:
  - 👗 Fashion (6 products)
  - 💻 Electronics (5 products)
  - 🛒 Groceries (5 products)
- **Shopping Cart** - Add/remove items, adjust quantities
- **User-Specific Carts** - Each user has their own separate cart
- **Checkout** - Complete purchases and view order confirmations

### Order Management

- **Order History** - View all past orders with details
- **Order Tracking** - See order ID, date, items, and total
- **User-Specific Orders** - Each user sees only their orders

### Admin Features

- **Admin Dashboard** - Exclusive interface for product management
- **Add Products** - Create new products with name, price, category, image, and description
- **Edit Products** - Modify existing product details
- **Delete Products** - Remove products from the catalog
- **Admin Authentication** - Role-based access control with admin credentials
- **Product Statistics** - View total products and total inventory value

## 📁 Project Structure

```
Ecommerece/
├── index.html              # Main entry point (login page)
├── signup.html             # Registration page
├── dashboard.html          # Shopping dashboard with products
├── profile.html            # User profile and settings
├── orders.html             # Order history
├── admin.html              # Admin dashboard for product management
├── script.js               # Authentication logic
├── style.css               # Global styling
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Any modern web browser (Chrome, Firefox, Safari, Edge)
- No server or backend required

### Installation & Running

1. **Extract the project files** to your desired location
2. **Open index.html** in your web browser (double-click the file)
3. **Login or Register** to access the application

### Demo Accounts

Use these pre-loaded accounts for testing:

**Admin Account** (Product Management)

| Email           | Password | Role  |
| --------------- | -------- | ----- |
| admin@gmail.com | admin123 | Admin |

**Regular User Accounts** (Shopping)

| Email            | Password    | Username   |
| ---------------- | ----------- | ---------- |
| demo@example.com | password123 | demo       |
| john@example.com | secure123   | john_doe   |
| jane@example.com | mypass456   | jane_smith |

## 📖 How to Use

### Registration

1. Click "Create one here" on the login page
2. Enter username, email, and password (min 6 characters)
3. Click "Sign Up" to create account
4. Account data is saved to browser localStorage

### Shopping

1. **Login** with your credentials
2. **Browse Products** - View all products or filter by category
3. **Add to Cart** - Click "Add to Cart" button on any product
4. **View Cart** - Click the cart icon in the top right
5. **Adjust Quantities** - Use +/- buttons to change quantities
6. **Remove Items** - Click "Remove" button for any item
7. **Checkout** - Click "Proceed to Checkout" to complete purchase

### Managing Profile

1. Click on your username dropdown in the navbar
2. Select "My Profile"
3. **Edit Username** - Change your username
4. **Change Password** - Provide current password and new password
5. Click "Save Changes" to update

### Viewing Orders

1. Click on your username dropdown
2. Select "Orders"
3. View all your completed orders with:
   - Order ID
   - Order date and time
   - Items purchased and quantities
   - Order total
   - Order status

### Admin Panel Access

1. **Login** with admin credentials (admin@gmail.com / admin123)
2. You'll be automatically redirected to the admin dashboard
3. **View Products** - See all products in a table format
4. **Add Product** - Click "Add New Product" button
   - Fill in product name, category, price, image URL, and description
   - Click "Save Product" to add to catalog
5. **Edit Product** - Click the edit icon on any product row
   - Modify the product details
   - Click "Save Product" to update
6. **Delete Product** - Click the trash icon on any product row
   - Confirm deletion when prompted
7. **View Statistics** - See total products and total inventory value at the top

## 🛒 Product Categories

### Fashion (6 items)

- Cotton T-Shirt - $29.99
- Classic Blue Jeans - $49.99
- Running Shoes - $89.99
- Winter Jacket - $149.99
- Summer Dress - $59.99
- Sports Shorts - $34.99

### Electronics (6 items)

- Wireless Headphones - $79.99
- Smart Watch - $199.99
- Laptop - $899.99
- Smartphone - $699.99
- Tablet - $449.99
- Camera - $599.99

### Groceries (5 items)

- Organic Rice - $12.99
- Organic Apples - $5.99
- Organic Milk - $4.49
- Vegetables Bundle - $8.99

## 💾 Data Storage

All data is stored in the browser's localStorage:

- **Users**: `users` - Array of all registered users with role field
- **Current User**: `currentUser` - Currently logged-in user
- **Admin Products**: `adminProducts` - Array of all products (managed by admins)
- **User Carts**: `cart_[email]` - Each user's shopping cart
- **User Orders**: `orders_[email]` - Each user's order history
- **Join Date**: `joinDate_[email]` - User account creation year

### User Object Structure

```json
{
  "username": "demo",
  "email": "demo@example.com",
  "password": "password123",
  "role": "user"
}
```

### Product Object Structure

```json
{
  "id": 1,
  "name": "Product Name",
  "category": "Fashion",
  "price": 99.99,
  "image": "https://images.pexels.com/...",
  "description": "Product description"
}
```

### Order Object Structure

```json
{
  "id": "ORD-1234567890",
  "date": "2024-11-28T10:30:00.000Z",
  "items": [
    {
      "id": 1,
      "name": "Product Name",
      "price": 99.99,
      "qty": 2
    }
  ],
  "total": 199.98,
  "status": "completed"
}
```

## 🎨 Styling

The application uses:

- **Bootstrap 5.3.2** - Responsive grid and components
- **Bootstrap Icons** - Beautiful icon library
- **Custom CSS** - Gradient backgrounds, smooth animations
- **Responsive Design** - Works on desktop, tablet, and mobile devices

## 🔐 Security Notes

⚠️ **Important**: This is a frontend-only demo application:

- Passwords are stored in plain text in localStorage
- Not suitable for production use with real user data
- For production: Implement backend server with proper authentication
- Use HTTPS encryption for sensitive data
- Hash passwords using bcrypt or similar algorithms

## 🎯 Features Breakdown

### Authentication System

- User registration with email validation
- Login with email/password authentication
- Session persistence via localStorage
- Logout functionality with cart clearing

### Shopping Cart

- Add unlimited products
- Adjust quantities with +/- buttons
- Real-time total calculation
- User-specific cart isolation
- Cart persistence across sessions

### Product Management

- 16 products with images and descriptions
- Category-based filtering
- Price display with formatting
- Product image fallback handling
- Responsive product grid (4 items on desktop, 2 on tablet, 1 on mobile)

### Order Management

- Automatic order creation on checkout
- Unique order IDs with timestamps
- Complete order history
- Order status tracking
- Order total calculation

### User Profile Management

- Username editing
- Password change functionality
- Account creation date tracking
- Profile data persistence

## 🔄 Navigation Flow

**Regular Users:**

```
Login/Signup Page
    ↓
Dashboard (Shopping)
    ├→ Profile (Edit Account)
    ├→ Orders (Order History)
    └→ Logout
```

**Admin Users:**

```
Login Page
    ↓
Admin Dashboard (Product Management)
    ├→ Add Product
    ├→ Edit Product
    ├→ Delete Product
    └→ Logout
```

## ⚙️ Technical Details

- **Frontend Framework**: Vanilla JavaScript (No dependencies)
- **Styling**: Bootstrap 5.3.2 + Custom CSS
- **Icons**: Bootstrap Icons
- **Storage**: Browser localStorage API
- **Responsive**: Mobile-first design approach
- **Browser Compatibility**: All modern browsers

## 📱 Browser Support

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers

## 🚀 Deployment

### To deploy locally:

1. Simply open `index.html` in a web browser
2. No server setup required

### To deploy online:

1. Upload all files to a web hosting service (GitHub Pages, Netlify, Vercel, etc.)
2. Ensure all HTML files are in the root directory
3. Point domain to index location

## 📝 File Descriptions

| File           | Purpose                                        |
| -------------- | ---------------------------------------------- |
| index.html     | Login page with form validation                |
| signup.html    | User registration form                         |
| dashboard.html | Main shopping interface with products and cart |
| profile.html   | User profile and account settings              |
| orders.html    | Order history and tracking                     |
| admin.html     | Admin dashboard for product management         |
| script.js      | Authentication logic for login/signup          |
| style.css      | Global styling and responsive design           |
| README.md      | Documentation (this file)                      |

## 🎓 Learning Resources

This project demonstrates:

- ✅ DOM manipulation with vanilla JavaScript
- ✅ Event handling and form validation
- ✅ localStorage API for data persistence
- ✅ Responsive web design
- ✅ CSS Flexbox and Grid
- ✅ Bootstrap framework usage
- ✅ ES6+ JavaScript features

## 🐛 Troubleshooting

### Cart appears empty when switching users

- **Solution**: This is expected behavior - each user has their own separate cart

### Images not loading

- **Solution**: Check internet connection - images are loaded from Pexels CDN

### Products not showing

- **Solution**: Clear browser cache or try incognito mode

### Can't login after signup

- **Solution**: Make sure you used the exact email and password you registered with

## 🔮 Future Enhancements

Potential improvements for production:

- [ ] Backend API for user authentication
- [ ] Database for persistent storage
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email verification system
- [ ] Order tracking with shipping updates
- [ ] Product reviews and ratings
- [ ] Wishlist functionality
- [ ] Search functionality
- [x] Admin panel for product management (Completed)
- [ ] User account recovery options

## 📄 License

This is a demo project. Feel free to modify and use for learning purposes.

## 👥 Contributors

Created as an e-commerce demonstration project.

---

**Last Updated**: November 28, 2025

**Version**: 1.0.0
