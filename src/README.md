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
Assessment 03 - Full Backend APIs with Auth & Validation1. What Is New In Assessment 03In Assessment 02, only backend setup and DB connection was done.
In Assessment 03, all 8 APIs are completed with Auth, Validation and Role handling.JWT Auth added for all APIsInput validation added for all APIsOrganization + Team + Project flow completedInvitation system addedTasks, Milestones, Comments and Activity completed2. Auth FlowUser registers / logs in and gets JWT tokenFrontend saves tokenEvery API request sends token in header:
Authorization: Bearer + tokenMiddleware checks tokenIf no token, API returns: No tokenIf token is valid, request goes to controller3. APIs In Detail - Assessment 031. Organizations - /api/v1/organizationsCreate organizationGet all organizations of logged in userGet one organizationUpdate organizationDelete organization2. Invitations - /api/v1/invitationsInvite user to organization by emailAccept invitationReject invitationGet all invitations3. Teams - /api/v1/teamsCreate team inside organizationAdd members to teamGet all teamsGet one teamUpdate teamDelete team4. Projects - /api/v1/projectsCreate project inside organization / teamGet all projectsGet one projectUpdate projectDelete project5. Milestones - /api/v1/milestonesCreate milestone inside projectGet all milestones of a projectUpdate milestoneDelete milestone6. Tasks - /api/v1/tasksCreate task inside projectAssign task to userChange task status - todo / in-progress / doneGet all tasksGet one taskUpdate taskDelete task7. Comments - /api/v1/commentsAdd comment on taskGet all comments of a taskDelete comment8. Activity - /api/v1/activityShows history of all actionsExample: Task created, Task updated, Member invitedGet activity of organization / project4. Frontend - Backend - Database ConnectionFrontend (:3000) -> Backend (:4000) -> MongoDBFrontend sends request using fetch() with token.
Backend checks auth in middleware, checks validation, then goes to service -> repository.
Repository talks to MongoDB.
MongoDB returns data.Example - Create Project:
const res = await fetch("localhost:4000", {
method: "POST",
headers: {
"Content-Type": "application/json",
"Authorization": "Bearer " + token
},
body: JSON.stringify({ name: "Website Redesign", organizationId: "123" }),
});5. How To Check Assessment 03Backend terminal: Server running on port 4000Open localhost:4000 - Should show No tokenLogin from frontend and get tokenNow try same API with token - Should show organizations listTry all 8 APIs one by one from frontend / Postman6. Common IssuesNo token - Login first, token is not sentInvalid token - Token expired, login againFailed to fetch - Backend is off, run npm run devValidation error - Required fields are missing, check bodyCannot GET /login on 4000 - Backend has no page, go to frontend on 30007. Future WorkFile upload for tasksReal-time updatesNotifications for invitationsTask comments UI