# WorkSphere Backend

This is the backend of WorkSphere app. Built with Node.js + Express + MongoDB.

Where Does Backend Start From
Backend starts from src/index.js
All routes are connected in src/app.js

Backend Structure
src/index.js - Entry point, starts server on PORT 4000
src/app.js - Express app and routes
src/db.js - MongoDB connection
src/routes/v1 - 8 APIs are here
src/controllers - Handle requests
src/services - Business logic
src/repositories - Database logic
src/validation - Input validation
src/middleware - Auth and error handling

APIs
/api/v1/organizations
/api/v1/invitations
/api/v1/teams
/api/v1/projects
/api/v1/milestones
/api/v1/tasks
/api/v1/comments
/api/v1/activity

How To Run Backend
npm install
npm run dev
Backend will run on http://localhost:4000

How To Check Backend
Open in browser http://localhost:4000/api/v1/organizations
If it shows No token, backend is working

How To Run Tests
npm test

Env Variables
PORT=4000
MONGO_URI=your_mongo_uri
JWT_SECRET=your_secret