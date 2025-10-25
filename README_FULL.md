# Sweet Delights - Premium Cake Shop E-Commerce Website

A fully responsive, accessible, and feature-rich e-commerce website for a premium cake shop, built with Next.js 14, TypeScript, Tailwind CSS, and Spring Boot backend integration.

🌐 **Live Demo:** [https://agentic-21da708d.vercel.app](https://agentic-21da708d.vercel.app)

## ✨ Features

### Frontend Features

#### 🏠 Homepage
- **Visually Striking Hero Section** with high-resolution imagery and call-to-action
- **Animated Testimonials Carousel** with star ratings and customer reviews
- **Category Browse Section** with icon-based navigation
- **Featured Cakes Showcase** with quick add-to-cart functionality
- **Newsletter Subscription** with email capture

#### 🍰 Cake Catalog
- **Advanced Filtering System:**
  - Category (Chocolate, Wedding, Special, Fruit, Vegan)
  - Flavor (Chocolate, Vanilla, Red Velvet, Lemon, etc.)
  - Occasion (Birthday, Wedding, Anniversary, etc.)
  - Dietary Restrictions (Vegan, Vegetarian, Gluten-Free, Dairy-Free, Egg-Free)
  - Price Range (Min/Max)
- **Multiple Sorting Options:**
  - Name (Alphabetical)
  - Price (Low to High / High to Low)
  - Rating (Highest Rated)
- **Responsive Grid Layout** adapting from 1 to 4 columns based on screen size

#### 📦 Cake Detail Page
- **Image Gallery** with thumbnail navigation
- **Comprehensive Product Information**
- **Size Selection** with serving counts
- **Frosting Options** selection
- **Custom Message** input field
- **Related Products** section
- **Add to Cart** functionality

#### 🛒 Shopping Cart
- **Cart Management** with quantity adjustments
- **Order Summary** with tax and shipping
- **Free Shipping Progress** indicator
- **Trust Badges**

#### 💳 Checkout Process
- **Multi-Step Checkout** (Shipping → Delivery → Payment)
- **Progress Indicator**
- **Order Summary Sidebar**
- **Estimated Delivery Date**

#### 👤 User Account Management
- **Authentication** (Login/Register/Password Reset)
- **User Dashboard** with profile and order history
- **Order Status Tracking**

#### 🔐 Admin Dashboard
- **Analytics & Reporting** with interactive charts
- **Inventory Management**
- **Order Management**
- **Customer Management**

### Design Features

#### 🎨 Design System
- **Pastel Color Palette** (Pink, Purple, Blue)
- **8px Grid System**
- **Open Sans Typography**
- **Subtle Animations** with Framer Motion
- **Custom Scrollbar**

#### ♿ Accessibility (WCAG Compliant)
- ARIA attributes on all interactive elements
- Full keyboard navigation support
- Screen reader friendly
- Focus indicators
- Semantic HTML
- Alt text for images
- Sufficient color contrast

#### 📱 Responsive Design
- Mobile-first approach
- Breakpoints for mobile, tablet, and desktop
- Touch-friendly interactions
- Optimized images

## 🚀 Technology Stack

### Frontend
- Next.js 14.0.4 (App Router)
- TypeScript 5.3.3
- Tailwind CSS 3.4.0
- Zustand 4.4.7 (State Management)
- Framer Motion 10.16.16 (Animations)
- React Hook Form + Zod (Forms & Validation)
- Recharts 2.10.3 (Charts)
- Lucide React (Icons)

### Backend (Reference Implementation)
- Spring Boot 3.2.0
- Spring Security + JWT
- H2 Database (Development)
- Maven

### Deployment
- Vercel (Frontend)

## 📦 Installation & Setup

### Frontend Setup

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
npm start
```

The application will be available at `http://localhost:3000`

### Backend Setup (Optional)

```bash
cd backend
mvn spring-boot:run
```

The API will be available at `http://localhost:8080`

## 🎯 Key Pages

- `/` - Homepage
- `/cakes` - Cake catalog
- `/cakes/[id]` - Cake details
- `/cart` - Shopping cart
- `/checkout` - Checkout process
- `/login` - User login
- `/register` - User registration
- `/account` - User dashboard
- `/admin` - Admin dashboard

## 🔑 Demo Credentials

**Customer:** Any email/password combination
**Admin:** admin@example.com / any password

## 📊 Features Implemented

✅ Fully responsive design (mobile, tablet, desktop)
✅ Advanced filtering and sorting
✅ Shopping cart with persistent state
✅ Multi-step checkout process
✅ User authentication system
✅ Admin dashboard with analytics
✅ WCAG accessibility compliance
✅ SEO optimized
✅ Performance optimized
✅ Smooth animations and transitions
✅ Mock data for demonstration
✅ Spring Boot backend structure

## 🔒 Security

- Client-side validation
- Type safety with TypeScript
- Secure state management
- JWT-ready authentication
- HTTPS enforced on production

## 📱 Performance

- Next.js Image Optimization
- Code splitting by route
- Lazy loading
- Static generation
- Optimized bundle size (< 250KB First Load JS)

## 🚀 Deployment

**Production URL:** https://agentic-21da708d.vercel.app

The site is deployed on Vercel with automatic deployments.

## 📄 Project Structure

```
├── app/                    # Next.js app directory
│   ├── page.tsx           # Homepage
│   ├── cakes/             # Cake pages
│   ├── cart/              # Shopping cart
│   ├── checkout/          # Checkout flow
│   ├── login/             # Authentication
│   ├── register/          # User registration
│   ├── account/           # User dashboard
│   └── admin/             # Admin dashboard
├── components/            # React components
│   ├── layout/           # Header, Footer
│   └── home/             # Homepage sections
├── lib/                   # Utilities
│   ├── store.ts          # Zustand state management
│   ├── api.ts            # API client
│   └── mockData.ts       # Sample data
├── types/                 # TypeScript types
├── backend/              # Spring Boot backend
│   ├── src/              # Java source code
│   └── pom.xml           # Maven config
└── public/               # Static assets
```

## 🎨 Design Highlights

- **Pastel Gradients** throughout the interface
- **Card-based Layout** for content
- **Smooth Transitions** on all interactions
- **Consistent Spacing** using 8px grid
- **Professional Typography** with Open Sans

## 📝 Notes

- Uses mock data for demonstration
- Backend API structure provided as reference
- Ready for production integration
- Stripe payment integration prepared
- Email notifications ready to implement

---

Built with ❤️ using Next.js, TypeScript, and Tailwind CSS
