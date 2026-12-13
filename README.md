# DevDesk - Developer Issue Management System

DevDesk is a MERN-stack app that helps a development team track bugs and tasks.
I chose it because issue tracking has clear rules (an issue can't skip from open
straight to resolved), so I could focus on structure, validation, testing and
clean code instead of just building screens.

## Screenshots
![Dashboard](screenshots/Dashboard1.png)
![Dashboard](screenshots/Dashboard2.png)

![Issues](screenshots/Issues1.png)
![Issues](screenshots/Issues2.png)

![Tests](screenshots/Test1.png)
![Tests](screenshots/Test2.png)


## Features
- Create, view, update and delete issues (title, description, priority, assignee, due date)
- Status workflow enforced by the server: open -> in-progress -> resolved, and resolved -> open to reopen
- Every create and update is saved in the issue's history, shown as an expandable timeline
- Dashboard with counts, a recent activity feed and a priority breakdown
- Search, plus filters for status, priority and "assigned to me"
- Overdue issues (past their due date and not resolved) are highlighted in red
- Automated tests for the status rules

## Tech stack
MongoDB Atlas, Express.js, React (Vite) and Node.js. Plain CSS and inline SVG icons, with no UI libraries.

## Project structure
```
devdesk
├── server
│   ├── controllers/   request logic
│   ├── models/        Mongoose schema
│   ├── routes/        API routes
│   ├── utils/         status rules
│   └── tests/         automated tests
├── client             React app
├── screenshots
└── code0_NOTES.md
```

## How to run
1. Clone the repo.
2. Backend:
```
cd server
npm install
```
   Copy `.env.example` to `.env` and add your own MongoDB connection string, then run:
```
node server.js
```
3. Frontend, in a second terminal:
```
cd client
npm install
npm run dev
```
4. Open the link it prints, usually http://localhost:5173

If MongoDB Atlas refuses the connection, add your current IP address under Network Access.

## API
| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | /api/issues | Create an issue (always starts as open) |
| GET | /api/issues | List issues, with optional ?status= and ?priority= filters |
| PUT | /api/issues/:id | Update an issue (status changes are validated) |
| DELETE | /api/issues/:id | Delete an issue |

## Design decisions
- **Status rules live on the server** (`server/utils/statusRules.js`). If they were only in
  React, anyone calling the API directly could skip the workflow.
- **New issues always start as open.** The first version let a request create an issue
  as "resolved", which skipped the workflow, so I removed status from the create request.
- **History is stored inside each issue**, so the timeline and the activity feed need no extra collection.
- **The frontend is split into small components**, and the API address is kept in one file.

## Tests
```
cd server
npm test
```
Seven tests cover the allowed and rejected status transitions. To check they could fail, I
temporarily broke the rule and confirmed the tests caught it, then reverted.

## Using Code0
I used the Code0 VS Code extension, with GitHub Copilot CLI as the agent, for five
development activities: understanding the project, building the API, building the React
client, the history timeline, and refactoring and testing the status rules. Each one is
documented with screenshots in [code0_NOTES.md](code0_NOTES.md).

## What I built myself
- The `assignee` and `dueDate` fields in the model and controller
- The fix that stops issues being created as resolved
- Dashboard counts, filters, search and overdue highlighting, written with guidance from another AI assistant
- The redesigned layout, also written with guidance from another AI assistant
- Debugging every setup problem listed below

## Challenges I faced
- **`bad auth` from MongoDB:** my connection string still had the `< >` placeholders around the password.
  I removed them and added the database name.
- **`Cannot POST /api/issues`:** the routes file didn't exist yet. Later an old server was still running,
  so I learned that Node must be restarted after backend changes.
- **Atlas refused the connection** after my network changed. I added my new IP under Network Access.
- **A workflow bug** in the generated code: issues could be created as resolved. I found it while reviewing and fixed it.
- **Code0's session expired** during one task. I signed in again and resent the prompt.

## Future improvements
Login with roles (only developers can change status), deployment to the cloud, and server-side search.