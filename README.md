# Resume Selection - AI-Powered Job Matching SaaS

A full-stack application for recruiters to post jobs and match candidates using AI-powered resume parsing and ATS scoring.

## 🚀 Features

### For Recruiters
- Create and manage job postings
- AI-powered candidate matching
- Dashboard with analytics and insights
- ATS score filtering
- View candidate resumes

### For Candidates
- Browse available job openings
- Upload resumes (PDF)
- Automatic resume parsing and skill extraction
- Get matched to relevant jobs

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** Authentication
- **Multer** for file uploads
- **AI Service** for resume parsing (Python)

### Frontend
- **React 18** with Vite
- **React Router** for navigation
- **Tailwind CSS** for styling
- **Axios** for API calls
- **React Hot Toast** for notifications

## 📁 Project Structure

```
resumeSelection/
├── server/                 # Backend API
│   ├── src/
│   │   ├── modules/       # Feature modules (auth, jobs, resumes, dashboard)
│   │   ├── middlewares/  # Express middlewares
│   │   ├── utils/        # Utility functions
│   │   └── config/       # Configuration files
│   └── package.json
│
├── client/                # Frontend React app
│   ├── src/
│   │   ├── components/   # Reusable components
│   │   ├── contexts/     # React contexts
│   │   ├── pages/        # Page components
│   │   └── services/     # API services
│   └── package.json
│
└── ai-services/           # Python AI service for resume parsing
    └── resume-parser/
```

## 🚦 Getting Started

### Prerequisites

- Node.js 16+ and npm
- MongoDB (local or MongoDB Atlas)
- Python 3.8+ (for AI service)

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `server` directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/resume-selection
JWT_SECRET=your-secret-key-change-this-in-production
JWT_EXPIRE=7d
ALLOWED_ORIGINS=http://localhost:3000
AI_SERVICE_URL=http://localhost:8000
```

4. Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the `client` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

4. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:3000`

### AI Service Setup (Optional)

The AI service is used for resume parsing. If you want to run it locally:

1. Navigate to the AI service directory:
```bash
cd ai-services/resume-parser
```

2. Install Python dependencies:
```bash
pip install -r requirements.txt
```

3. Run the service:
```bash
python app.py
```

The AI service will be available at `http://localhost:8000`

## 🔐 Authentication

The application supports three user roles:

- **Candidate**: Can browse jobs and upload resumes
- **Recruiter**: Can create jobs, view dashboard, and match candidates
- **Admin**: Full access (same as recruiter)

### Registration

Users can register with:
- Name
- Email
- Password (must contain uppercase, number, and special character)
- Role (candidate or recruiter)

### Login

Users log in with email and password. JWT tokens are stored in localStorage.

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get current user profile
- `PUT /api/auth/profile` - Update user profile

### Jobs
- `POST /api/jobs` - Create job (Recruiter/Admin)
- `GET /api/jobs` - Get all jobs
- `GET /api/jobs/:jobId/match` - Match candidates to job (Recruiter/Admin)

### Resumes
- `POST /api/resumes/upload/:jobId` - Upload resume (Candidate)
- `GET /api/resumes` - Get all resumes (Recruiter/Admin)
- `GET /api/resumes/:resumeId/view` - View resume PDF (Recruiter/Admin)

### Dashboard
- `GET /api/dashboard/recruiter?minATS=60` - Get recruiter dashboard data

## 🎨 Frontend Routes

- `/login` - Login page
- `/register` - Registration page
- `/` - Home page (redirects based on role)
- `/dashboard` - Recruiter dashboard (Recruiter/Admin only)
- `/jobs/create` - Create job page (Recruiter/Admin only)
- `/jobs` - Browse jobs page (Candidate only)

## 🔒 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- CORS protection
- Rate limiting
- Helmet.js security headers
- Input validation with Joi

## 📝 Development

### Backend Development
```bash
cd server
npm run dev  # Uses nodemon for auto-reload
```

### Frontend Development
```bash
cd client
npm run dev  # Vite dev server with HMR
```

### Building for Production

**Backend:**
```bash
cd server
npm start
```

**Frontend:**
```bash
cd client
npm run build
npm run preview  # Preview production build
```

## 🐳 Docker Support

Docker configurations are available for both backend and AI service. Check the respective `Dockerfile` files.

## 📄 License

ISC

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📧 Support

For issues and questions, please open an issue on GitHub.
