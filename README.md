# Astraeus Books - Premium Online Bookstore

A full-stack, responsive, and elegantly designed web application for book enthusiasts. Built with Node.js, Express, MongoDB, and a modern minimalist vanilla HTML/CSS/JS frontend.

## ✨ Features
- **Modern Minimalist UI**: Clean, light-themed professional aesthetic with high-end typography.
- **Dynamic Shop**: Grid layout with real-time search, category filtering, and smart sorting.
- **Contextual Book Imagery**: Curated high-quality Unsplash images matched to each book's title and theme.
- **Book Details**: Rich product pages with plot summaries, ratings, and authors.
- **Secure Auth**: JWT-based login and registration using Bcryptjs.
- **Cart & Checkout**: Interactive cart management and a multi-step secure checkout.
- **Dashboard**: Personalized user profile and order history tracking.
- **Cloud Database**: Fully integrated with MongoDB Atlas for scalable data management.
- **Dockerized**: Easy deployment using Docker and Docker Compose.

## 📁 Project Structure
```text
Bookstore/
├── backend/                # Node.js + Express.js API
│   ├── config/             # Database & other configurations
│   ├── controllers/        # Business logic for routes
│   ├── middleware/         # JWT Auth & other middlewares
│   ├── models/             # Mongoose Schemas (User, Book, Order)
│   ├── routes/             # API Endpoints
│   ├── utils/              # Seeder scripts & utility functions
│   ├── .env                # Environment variables (Sensitive)
│   ├── package.json        # Dependencies & scripts
│   └── server.js           # Entry point
├── frontend/               # Vanilla HTML/CSS/JS Assets
│   ├── css/                # Design system & styles
│   ├── js/                 # API connection & UI logic
│   ├── index.html          # Professional Home Page
│   ├── shop.html           # Grid-based Shop
│   ├── book-details.html   # Depth-level details
│   ├── cart.html           # Selection management
│   ├── checkout.html       # Secure transaction
│   ├── login.html          # Member access
│   ├── register.html       # Account creation
│   └── profile.html        # Order history dashboard
├── Dockerfile              # Containerization instructions
├── docker-compose.yml       # Multi-container orchestration
└── README.md               # Project documentation
```

## 🛠️ Tech Stack
- **Frontend**: HTML5, CSS3, JavaScript (ES6+), FontAwesome, Google Fonts (Outfit & Inter).
- **Backend**: Node.js, Express.js.
- **Database**: MongoDB Atlas (Mongoose ODM).
- **Authentication**: JWT & Bcryptjs.
- **DevOps**: Docker & Docker Compose.

## 🚀 Setup Instructions

### Prerequisites
- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB)
- Docker (optional, for containerized run)

### Local Development
1. **Clone the repository**:
   ```bash
   git clone <repository_url>
   cd Bookstore
   ```

2. **Backend Setup**:
   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env` file in the `backend/` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb+srv://your_atlas_uri
   JWT_SECRET=super_secure_secret_12345
   NODE_ENV=development
   ```

4. **Seed Database**:
   ```bash
   npm run seed
   ```

5. **Start the Server**:
   ```bash
   npm run dev
   ```

6. **Access the Application**:
   Open **[http://localhost:5000](http://localhost:5000)** in your browser.

### Docker Deployment
1. Build and run the containers:
   ```bash
   docker-compose up --build
   ```
2. The app will be served at `http://localhost:5000`.

## 📜 Assessment Details
This project is designed as a professional-grade software engineering assessment, demonstrating:
- **Refined UX/UI**: Moving from generic dark modes to high-end minimalist editorial design.
- **Architecture**: Clean separation of concerns with a robust REST API backend.
- **Security**: JWT-based session management and salted password hashing.
- **DevOps**: Full containerization and cloud database integration.

## ⚖️ License
MIT License
