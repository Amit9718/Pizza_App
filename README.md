# Pizza Ordering Application

A full-stack pizza ordering application built with React, Node.js, Express, and MongoDB. Features include user authentication, custom pizza builder, payment integration with Razorpay, admin dashboard, and inventory management.

## Features

### User Features
- **Authentication System**: Complete registration, login, email verification, and password reset
- **Custom Pizza Builder**: Step-by-step pizza customization with bases, sauces, cheeses, and toppings
- **Shopping Cart**: Add multiple pizzas, modify quantities, and manage orders
- **Payment Integration**: Secure payment processing with Razorpay (test mode)
- **Order Tracking**: Real-time order status updates via WebSocket
- **Order History**: View past orders and their details

### Admin Features
- **Dashboard**: Overview of orders, revenue, and low stock alerts
- **Order Management**: Update order status (confirmed → preparing → ready → out for delivery → delivered)
- **Inventory Management**: Track stock levels, restock items, and receive low stock alerts
- **User Management**: View registered users and their details
- **Email Notifications**: Automatic alerts for low stock and new orders

### Technical Features
- **Real-time Updates**: Socket.io for live order status updates
- **Email Service**: Automated emails for verification, password reset, and notifications
- **Inventory Tracking**: Automatic stock updates after orders
- **Responsive Design**: Mobile-friendly interface with Material-UI
- **Security**: JWT authentication, password hashing, and input validation

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **Bcrypt** for password hashing
- **Nodemailer** for email services
- **Socket.io** for real-time communication
- **Razorpay** for payment processing
- **Node-cron** for scheduled tasks

### Frontend
- **React** with React Router
- **Material-UI** for components and styling
- **React Query** for data fetching and caching
- **React Hook Form** for form handling
- **Socket.io Client** for real-time updates
- **React Toastify** for notifications

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- Gmail account (for email services)
- Razorpay account (for payment integration)

### 1. Clone and Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd pizza-ordering-app

# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Environment Configuration

Create a `.env` file in the root directory:

```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/pizza-app
JWT_SECRET=your_jwt_secret_key_here
CLIENT_URL=http://localhost:3000

# Email configuration (Gmail example)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
ADMIN_EMAIL=admin@pizzaapp.com

# Razorpay configuration (Test mode)
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Inventory thresholds
PIZZA_BASE_THRESHOLD=20
SAUCE_THRESHOLD=15
CHEESE_THRESHOLD=10
VEGGIES_THRESHOLD=25
MEAT_THRESHOLD=15
```

### 3. Email Setup (Gmail)

1. Enable 2-factor authentication on your Gmail account
2. Generate an App Password:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
3. Use the generated password in `EMAIL_PASS`

### 4. Razorpay Setup

1. Create a Razorpay account at https://razorpay.com
2. Go to Dashboard → Settings → API Keys
3. Generate Test API Keys
4. Add the Key ID and Secret to your `.env` file

### 5. Database Initialization

```bash
# Initialize the database with sample data
node scripts/initializeDatabase.js
```

This will create:
- Admin user: `admin@pizzaapp.com` / `admin123`
- Test user: `user@test.com` / `user123`
- Sample pizza bases, sauces, cheeses, and toppings
- Initial inventory data

### 6. Start the Application

```bash
# Start both backend and frontend (recommended for development)
npm run dev

# Or start them separately:
# Backend only
npm run server

# Frontend only (in another terminal)
npm run client
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Usage Guide

### For Users
1. **Register**: Create an account and verify your email
2. **Login**: Sign in to access the dashboard
3. **Build Pizza**: Use the step-by-step pizza builder
4. **Add to Cart**: Review and modify your order
5. **Checkout**: Enter delivery address and pay with Razorpay
6. **Track Order**: Monitor real-time status updates

### For Admins
1. **Login**: Use admin credentials to access admin panel
2. **Dashboard**: View order statistics and alerts
3. **Manage Orders**: Update order status as they progress
4. **Inventory**: Monitor stock levels and restock items
5. **Users**: View registered user information

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/verify-email/:token` - Email verification
- `POST /api/auth/forgot-password` - Password reset request
- `POST /api/auth/reset-password/:token` - Password reset
- `GET /api/auth/me` - Get current user

### Pizza Components
- `GET /api/pizza/bases` - Get pizza bases
- `GET /api/pizza/sauces` - Get sauces
- `GET /api/pizza/cheeses` - Get cheeses
- `GET /api/pizza/toppings` - Get toppings

### Orders
- `POST /api/orders/create` - Create new order
- `POST /api/orders/verify-payment` - Verify Razorpay payment
- `GET /api/orders/my-orders` - Get user orders
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id/status` - Update order status (admin)

### Inventory (Admin)
- `GET /api/inventory` - Get all inventory
- `POST /api/inventory/:id/restock` - Restock item
- `GET /api/inventory/alerts/low-stock` - Get low stock items

### Admin
- `GET /api/admin/dashboard` - Dashboard statistics
- `GET /api/admin/users` - Get all users

## Project Structure

```
pizza-ordering-app/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── contexts/       # React contexts
│   │   ├── pages/          # Page components
│   │   │   └── admin/      # Admin pages
│   │   └── ...
├── middleware/             # Express middleware
├── models/                 # Mongoose models
├── routes/                 # Express routes
├── scripts/                # Utility scripts
├── services/               # Business logic services
├── server.js               # Express server
└── package.json
```

## Features in Detail

### Pizza Builder Flow
1. **Choose Base**: Select from 5 pizza base options
2. **Select Sauce**: Pick from 5 sauce varieties
3. **Pick Cheese**: Choose cheese type
4. **Add Toppings**: Select from vegetables, meats, and other toppings
5. **Review & Order**: Confirm details and add to cart

### Payment Flow
1. User proceeds to checkout from cart
2. Enters delivery address
3. Razorpay payment gateway opens
4. On successful payment, order is confirmed
5. Inventory is automatically updated
6. User and admin receive notifications

### Order Status Flow
- **Pending** → **Confirmed** → **Preparing** → **Ready** → **Out for Delivery** → **Delivered**

### Inventory Management
- Automatic stock deduction after orders
- Low stock alerts via email
- Threshold-based notifications
- Manual restocking capability

## Troubleshooting

### Common Issues

1. **Email not sending**
   - Check Gmail app password setup
   - Verify EMAIL_HOST and EMAIL_PORT settings

2. **Payment failing**
   - Ensure Razorpay test keys are correct
   - Check browser console for errors

3. **Database connection issues**
   - Verify MongoDB is running
   - Check MONGODB_URI in .env file

4. **Socket.io not working**
   - Check if both frontend and backend are running
   - Verify CORS settings

### Development Tips

1. **Hot Reload**: Use `npm run dev` for automatic restarts
2. **Database Reset**: Run initialization script to reset data
3. **Logs**: Check console for detailed error messages
4. **Testing**: Use provided test credentials for quick testing

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support or questions, please contact [your-email@domain.com]

---

**Note**: This application is configured for development and testing. For production deployment, ensure proper security measures, environment configurations, and database optimizations are in place.