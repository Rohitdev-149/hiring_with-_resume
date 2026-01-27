# Resume Selection Frontend

Modern React frontend for the Resume Selection SaaS platform.

## Features

- 🔐 Authentication (Login/Register)
- 👔 Recruiter Dashboard with job management
- 👤 Candidate job browsing and resume upload
- 🎨 Modern, responsive UI with Tailwind CSS
- 🔒 Protected routes with role-based access control
- 📱 Mobile-friendly design

## Tech Stack

- **React 18** - UI library
- **Vite** - Build tool
- **React Router** - Routing
- **Tailwind CSS** - Styling
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **Lucide React** - Icons

## Getting Started

### Prerequisites

- Node.js 16+ and npm

### Installation

```bash
cd client
npm install
```

### Development

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

### Build

```bash
npm run build
```

### Environment Variables

Create a `.env` file in the `client` directory:

```env
VITE_API_URL=http://localhost:5000/api
```

## Project Structure

```
client/
├── src/
│   ├── components/      # Reusable components
│   ├── contexts/        # React contexts (Auth)
│   ├── pages/          # Page components
│   ├── services/       # API services
│   ├── App.jsx         # Main app component
│   ├── main.jsx        # Entry point
│   └── index.css       # Global styles
├── public/             # Static assets
├── package.json
└── vite.config.js
```

## User Roles

- **Candidate**: Can browse jobs and upload resumes
- **Recruiter**: Can create jobs, view dashboard, and match candidates
- **Admin**: Full access (same as recruiter)

## API Integration

The frontend integrates with the backend API at `/api` endpoints:

- `/api/auth/*` - Authentication
- `/api/jobs/*` - Job management
- `/api/resumes/*` - Resume operations
- `/api/dashboard/*` - Dashboard data

All API calls include JWT authentication tokens automatically.
