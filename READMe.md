                        Candidate Referral System
A full-stack MERN application for managing candidate referrals with resume upload.

🚀 Quick Start
Prerequisites
Node.js (v14+)

MongoDB (local or Atlas)

Setup & Run
1. Backend Setup

bash
cd server
npm install

# Create .env file with:
# MONGO_URI=mongodb://127.0.0.1:27017/candidate-referral
# PORT=5000
# CLIENT_URL=http://localhost:3000

npm run seed
npm run dev
2. Frontend Setup

bash
cd client
npm install
npm run dev
3. Access Application

Frontend: http://localhost:3000

Backend API: http://localhost:5000

📋 Features
✅ Add candidates with resume upload (PDF only)

✅ View all candidates in dashboard

✅ Update candidate status (Pending → Reviewed → Hired)

✅ Search & filter candidates

✅ Responsive design

✅ Form validation

✅ File upload handling

🛠️ Tech Stack
Frontend: React, Vite, CSS
Backend: Node.js, Express, MongoDB, Mongoose
File Upload: Multer (local storage)

🔧 API Endpoints
Method	Endpoint	Description
POST	/api/candidates	Create candidate
GET	/api/candidates	Get all candidates
PUT	/api/candidates/:id/status	Update status
DELETE	/api/candidates/:id	Delete candidate
⚠️ Notes
MongoDB must be running locally on port 27017

Resume files stored locally in server/uploads/

Max file size: 5MB (PDF only)

Sample data included via seed script

📁 Project Structure
text
/
├── server/ (Backend API)
└── client/ (React Frontend)
Start both servers and visit http://localhost:3000 to begin!


📁 Project Structure
text
/
├── server/                 # Backend application
│   ├── config/            # Database configuration
│   ├── controllers/       # Route controllers
│   ├── middleware/        # Custom middleware
│   ├── models/           # Mongoose models
│   ├── routes/           # API routes
│   ├── uploads/          # Resume file storage
│   └── utils/            # Utility functions
└── client/               # Frontend application
    ├── src/
    │   ├── components/   # React components
    │   ├── api/          # API client functions
    │   └── styles/       # CSS styles# Referral_Management_System
