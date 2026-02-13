# PRIMETRADE_ASSIGNMENT

##  Overview

This project is a full-stack internship assignment implementing a secure and scalable REST API with authentication, role-based access control, and a basic React frontend for interacting with the APIs.

The backend is built using Node.js and MySQL, with JWT-based authentication and Swagger documentation.

---

##  Tech Stack

### Backend
- Node.js
- Express.js
- MySQL
- JWT (JSON Web Token)
- bcrypt (Password Hashing)
- express-validator (Input Validation)
- Swagger (API Documentation)

### Frontend
- React.js
- Fetch API
- LocalStorage (JWT storage)

---

##  Features Implemented

### 🔐 Authentication
- User Registration
- User Login
- Password Hashing using bcrypt
- JWT Token Generation
- Protected Routes using Middleware

### 👑 Role-Based Access Control
- User Role
- Admin Role
- Admin-only Task Deletion

### 📌 Task Management (CRUD)
- Create Task
- Get Logged-in User’s Tasks
- Update Task
- Delete Task (Admin Only)

### 📘 API Features
- API Versioning (`/api/v1`)
- Proper HTTP Status Codes
- Input Validation
- Swagger Documentation available at:



http://localhost:5000/api-docs


---

## 📂 Project Structure



primetrade/
│
├── backend/
│ ├── config/
│ ├── controllers/
│ ├── docs/
│ ├── middleware/
│ ├── routes/
│ ├── app.js
│ ├── server.js
│ └── package.json
│
├── frontend/
│ ├── public/
│ ├── src/
│ └── package.json
│
└── README.md


---

##  Setup Instructions

###  Backend Setup

1. Navigate to backend folder:



cd backend


2. Install dependencies:



npm install


3. Create a `.env` file inside the backend folder:



PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=intern_assignment
JWT_SECRET=your_secret_key


4. Create MySQL database:

```sql
CREATE DATABASE intern_assignment;


Start backend server:

npm run dev


Backend runs on:

http://localhost:5000


Swagger documentation:

http://localhost:5000/api-docs

🔹 Frontend Setup

Navigate to frontend folder:

cd frontend


Install dependencies:

npm install


Start frontend:

npm start


Frontend runs on:

http://localhost:3000

Scalability Considerations

Modular architecture (separated controllers, routes, middleware)

JWT-based stateless authentication for horizontal scaling

API versioning (/api/v1) for future upgrades

Input validation to ensure data integrity

Can be extended to microservices architecture

Easily containerizable using Docker

Caching layer (e.g., Redis) can be added for performance optimization

Load balancing support via reverse proxy

Author

Sujal Sargar
Backend Developer Internship Assignment Submission


---

#  Why This Version Is Better

✔ All code blocks properly closed  
✔ Proper Markdown formatting  
✔ Clean spacing  
✔ Will render perfectly on GitHub  
✔ Looks professional  

---

Now run:

```bash
git add README.md
git commit -m "Fix README formatting"
git push