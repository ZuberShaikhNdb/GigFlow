📘 README.md — GigFlow (Full Stack Development Internship Assignment)
🔗 Project Name

GigFlow – Mini Freelance Marketplace

📌 Project Overview

GigFlow is a full-stack freelance marketplace where:

Clients can post jobs (Gigs)

Freelancers can apply with bids

Clients can hire exactly one freelancer

The system ensures data consistency using MongoDB transactions

This project demonstrates secure authentication, complex database relationships, and atomic business logic.

🛠️ Tech Stack
Frontend

React.js (Vite)

Tailwind CSS

Redux Toolkit

Axios

React Router DOM

Backend

Node.js

Express.js

MongoDB (Mongoose)

JWT Authentication (HttpOnly Cookies)

🔐 Authentication

Secure Register & Login

Passwords hashed using bcrypt

JWT stored in HttpOnly cookies

Protected routes using middleware

👥 User Roles

Roles are dynamic:

Any user can act as a Client (post gigs)

Any user can act as a Freelancer (bid on gigs)

No fixed roles — behavior is decided by action.

📄 Core Features
1️⃣ Gig Management

Post new gigs (title, description, budget)

Browse all open gigs

Search gigs by title

Gigs automatically switch from open → assigned when hired

2️⃣ Bidding System

Freelancers can submit bids with:

Message

Price

Gig owners can view all bids

Owner cannot bid on own gig

3️⃣ Hiring Logic (Atomic & Safe)

Client can hire only one freelancer

When hired:

Gig → assigned

Selected bid → hired

All other bids → rejected

✅ Implemented using MongoDB Transactions
✅ Prevents race conditions (bonus requirement)

🔁 API Endpoints
Auth
Method	Endpoint	Description
POST	/api/auth/register	Register user
POST	/api/auth/login	Login user
POST	/api/auth/logout	Logout user
Gigs
Method	Endpoint	Description
GET	/api/gigs	Fetch open gigs
POST	/api/gigs	Create new gig
Bids
Method	Endpoint	Description
POST	/api/bids	Submit a bid
GET	/api/bids/:gigId	View bids (owner only)
PATCH	/api/bids/:bidId/hire	Hire freelancer
🧠 Key Technical Highlights

JWT authentication using HttpOnly cookies

Redux Toolkit for global state

Protected routes in frontend

MongoDB transactions for hiring logic

Clean, scalable folder structure

Environment Setup
Backend .env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/gigflow
JWT_SECRET=your_secret


How to Run Locally
Backend
cd backend
npm install
npm run dev


Frontend
cd frontend
npm install
npm run dev
