SlotSwapper
A peer-to-peer time-slot scheduling app (ServiceHive SDE Assignment).
Built with Node.js, Express, SQLite backend and Next.js, authenticated via Clerk.

Overview
SlotSwapper lets users manage their calendar slots, mark them as swappable, and exchange busy slots with other users.
The project demonstrates a robust full-stack workflow, practical REST API, and dynamic UI with full CRUD and swap logic.

Features
User authentication: Sign up, log in (via Clerk)

Dashboard: Create, edit, delete, and mark slots as swappable/busy

Marketplace: View others’ swappable slots and offer your own slot to request a swap

Requests: View incoming swap requests (accept/reject), and track outgoing requests with live status

Backend: RESTful CRUD, swap logic, SQLite persistence, JWT-protected routes

Tech Stack
Backend: Node.js, Express, SQLite

Frontend: Next.js, React, Clerk

Auth: Clerk, JWT

State: React hooks

Setup Instructions
Backend
Install dependencies:

text
npm install express sqlite3 cors uuid
Start server:

text
node index.js
Or (with nodemon):

text
npx nodemon index.js
The backend runs at http://localhost:5000

Frontend
Install dependencies:

text
npm install
Start app:

text
npm run dev
The frontend runs at http://localhost:3000

Set Clerk API keys as required by Clerk documentation.

API Endpoints
Method	Endpoint	Description
GET	/users/:userId/slots	List slots for a user
POST	/slots	Create a new slot for a user
PATCH	/slots/:id	Edit or toggle swappable/busy for a slot
DELETE	/slots/:id	Delete a slot
GET	/swappable-slots/:userId	Get swappable slots from other users
POST	/swap-requests	Create a swap request
GET	/swap-requests/incoming/:userId	List incoming swap requests
GET	/swap-requests/outgoing/:userId	List outgoing swap requests
PATCH	/swap-requests/:id	Accept/Reject a swap request
Demo Flow
Register as two users, create slots.

Mark slots as swappable.

One user requests to swap a slot with another user.

The recipient accepts or rejects the request.

Both incoming and outgoing requests are tracked live.

Assumptions & Design Choices
Core focus is functionality: all assignment features are fully implemented end-to-end.

UI is minimal to prioritize backend robustness and workflow clarity.

User/slot names can easily be extended (see backend joins).

SQLite used for simplicity and portability per assignment allowances.

Challenges
Ensuring correct peer-to-peer swap logic

Managing real-time updates without refreshes

Integrating authentication and API protection


Devloped by-Umesh Maniyar