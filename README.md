MERN Task Management System

A full-stack Task Management System built using the MERN stack (MongoDB, Express, React, Node.js) with JWT authentication.
This project allows users to register, log in, and manage their tasks securely.

🚀 Features

🔐 User Authentication

Register & Login

JWT-based authentication

🧾 Task Management

Create new tasks

View all tasks

Update task status (Pending / Completed)

Edit tasks

Delete tasks

📅 Task Attributes

Title

Description

Due Date

Priority (Low / Medium / High)

📄 Pagination for task listing

🛡️ Protected Routes (only logged-in users can access tasks)

🛠️ Tech Stack
Frontend

React (Vite)

React Router DOM

Axios

CSS

Backend

Node.js

Express.js

MongoDB Atlas

Mongoose

JWT (jsonwebtoken)

bcryptjs

📁 Project Structure
todolist/
│
├── Server/                     # Backend
│   ├── models/
│   ├── middleware/
│   ├── index.js
│   ├── package.json
│
├── task-management-system/     # Frontend
│   ├── src/
│   │   ├── App.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── Create.jsx
│   │   ├── EditTask.jsx
│   │   └── TaskDetails.jsx
│   ├── public/
│   ├── package.json
│
└── README.md

⚙️ Installation & Setup
1️⃣ Clone the Repository
git clone https://github.com/Shreya-3110/task-management-system-mern.git
cd todolist

2️⃣ Backend Setup
cd Server
npm install


Create a .env file:

MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret


Run backend:

npm run dev

3️⃣ Frontend Setup
cd ../task-management-system
npm install
npm run dev


Frontend runs on:

http://localhost:5173


Backend runs on:

http://localhost:3001

🔑 Authentication Flow

User logs in → JWT token stored in localStorage

Token sent in Authorization header

Backend validates token for protected routes

🧪 Sample Credentials

You can register a new user or use existing credentials if already created.



📌 Assignment Details

Project: MERN Task Management System

Authentication: JWT

Database: MongoDB Atlas

Frontend: React (Vite)

Backend: Node.js + Express

👩‍💻 Author

Shreya Upadhyay
GitHub: Shreya-3110
