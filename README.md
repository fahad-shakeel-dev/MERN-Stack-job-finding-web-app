# MERN Stack Job Seeking Web Application

## Table of Contents
- [Project Overview](#project-overview)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Folder Structure](#folder-structure)
- [Environment Setup](#environment-setup)
- [How to Run](#how-to-run)
- [Screenshots](#screenshots)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)
- [License](#license)

---

## Project Overview
This is a full-stack job seeking web application built using the MERN stack (MongoDB, Express.js, React.js, Node.js). The platform allows users to search and apply for jobs, post job listings, manage applications, and more. It features authentication, resume uploads, and a modern UI.

## Features
- User registration and login (with JWT authentication)
- Google OAuth login
- Post, edit, and delete job listings
- Apply for jobs and upload resumes
- View and manage applications
- Responsive UI with modern design
- Error handling and validation

## Technologies Used
- **Frontend:** React.js, Vite
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (with Mongoose)
- **Authentication:** JWT, Passport.js (Google OAuth)
- **File Uploads:** express-fileupload, Cloudinary
- **Other:** dotenv, bcrypt, validator, cookie-parser, cors

## Folder Structure
```
MERN-Stack-Job-Seeking-Web-Application/
├── backend/
│   ├── app.js
│   ├── server.js
│   ├── package.json
│   ├── config/
│   │   └── config.env
│   ├── controllers/
│   │   ├── applicationController.js
│   │   ├── jobController.js
│   │   └── userController.js
│   ├── database/
│   │   └── dbConnection.js
│   ├── middlewares/
│   │   ├── auth.js
│   │   ├── catchAsyncError.js
│   │   └── error.js
│   ├── models/
│   │   ├── applicationSchema.js
│   │   ├── jobSchema.js
│   │   └── userSchema.js
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   ├── jobRoutes.js
│   │   └── userRoutes.js
│   └── utils/
│       └── jwtToken.js
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── public/
│   │   ├── heroS.jpg
│   │   ├── JobZee-logos__transparent.png
│   │   ├── JobZee-logos__white.png
│   │   ├── JobZeelogo.png
│   │   ├── login.png
│   │   ├── notfound.png
│   │   ├── register.png
│   │   ├── vite.svg
│   │   └── CVs/
│   │       ├── cv1.jpg
│   │       ├── cv2.jpg
│   │       ├── cv3.jpg
│   │       ├── cv4.jpg
│   │       └── cv5.jpg
│   └── src/
│       ├── App.css
│       ├── App.jsx
│       ├── main.jsx
│       └── components/
│           ├── Application/
│           │   ├── Application.jsx
│           │   ├── MyApplications.jsx
│           │   └── ResumeModal.jsx
│           ├── Auth/
│           │   ├── Login.jsx
│           │   └── Register.jsx
│           ├── Home/
│           │   ├── HeroSection.jsx
│           │   ├── Home.jsx
│           │   ├── HowItWorks.jsx
│           │   ├── PopularCategories.jsx
│           │   └── PopularCompanies.jsx
│           ├── Job/
│           │   ├── JobDetails.jsx
│           │   ├── Jobs.jsx
│           │   ├── MyJobs.jsx
│           │   └── PostJob.jsx
│           ├── Layout/
│           │   ├── Footer.jsx
│           │   └── Navbar.jsx
│           └── NotFound/
│               └── NotFound.jsx
```

## Environment Setup
1. **Clone the repository:**
   ```powershell
   git clone <repo-url>
   cd MERN-Stack-Job-Seeking-Web-Application
   ```
2. **Backend Environment Variables:**
   - Create a `.env` file in `backend/config/` named `config.env`.
   - Example:
     ```env
     PORT=5000
     MONGO_URI=your_mongodb_connection_string
     JWT_SECRET=your_jwt_secret
     CLOUDINARY_CLOUD_NAME=your_cloudinary_name
     CLOUDINARY_API_KEY=your_cloudinary_api_key
     CLOUDINARY_API_SECRET=your_cloudinary_api_secret
     SESSION_SECRET=your_session_secret
     GOOGLE_CLIENT_ID=your_google_client_id
     GOOGLE_CLIENT_SECRET=your_google_client_secret
     ```
3. **Install dependencies:**
   ```powershell
   cd backend; npm install
   cd ../frontend; npm install
   ```

## How to Run
1. **Start the backend server:**
   ```powershell
   cd backend; npm run dev
   ```
2. **Start the frontend app:**
   ```powershell
   cd frontend; npm run dev
   ```
3. **Access the app:**
   - Frontend: [http://localhost:5173](http://localhost:5173)
   - Backend API: [http://localhost:5000](http://localhost:5000)

## Screenshots
## Screenshots
- ![Home Page](screenshorts/Home.png)
- ![Login Page](screenshorts/Login.png)
- ![Signup Page](screenshorts/Signup.png)
- ![All Jobs Page](screenshorts/All-Jobs.png)
- ![My Applications Page](screenshorts/My-Applications.png)
- ![Post Job Page](screenshorts/PostJob.png)
- ![Update Job Page](screenshorts/Update-Job.png)

---

## API Endpoints
- **User:** `/api/v1/user` (register, login, Google OAuth)
- **Job:** `/api/v1/job` (CRUD operations)
- **Application:** `/api/v1/application` (apply, view applications)

## Contributing
Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## 📌 Credits

This project is based on [MERN-Stack-Job-Seeking-Web-Application](https://github.com/Zeeshu911/MERN-Stack-Job-Seeking-Web-Application), originally created by [Zeesu911].  
I have redesigned the entire frontend while keeping the backend functionality intact.
