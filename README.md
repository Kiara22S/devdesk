# DevDesk - Developer Issue Management System

DevDesk is a MERN-stack app that helps a development team track bugs and tasks.
I chose it because issue tracking has clear rules (an issue can't skip from open
straight to resolved), so I could focus on structure, validation, testing and
clean code instead of just building screens.

**Problem solved:** DevDesk keeps bug and task tracking structured by preventing issues from skipping workflow stages or changing state without an audit trail.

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
Application architecture: The React client calls an Express REST API, which stores issues and their status history in MongoDB Atlas through Mongoose.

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


I used Code0 across five development tasks, reviewing diffs and verifying changes manually.
Full logs and screenshots are in [code0_NOTES.md](code0_NOTES.md).

### 1. Understanding the Project
- **How Code0 helped:** Explained the project structure and flagged that `server.js` imported a routes file that did not exist yet.
- **What I independently verified:** Checked the repository files directly and confirmed `routes/issueRoutes.js` was missing.
- **Outcome:** Clarified the immediate build order and added a start script.

### 2. Building the Issue API
- **How Code0 helped:** Generated `issueController.js`, `issueRoutes.js`, and model updates for CRUD endpoints, server-enforced status transitions (`open -> in-progress -> resolved`), and history entries, presenting each file change for approval.
- **What I independently verified:** Reviewed every change before approving, then tested creating issues, listing issues, and rejecting invalid `open -> resolved` transitions in PowerShell.
- **Outcome:** Working REST API with server-enforced status rules and history tracking.

### 3. Building the React Frontend
- **How Code0 helped:** Created an implementation plan first, then scaffolded the Vite React app, components (`App`, `IssueForm`, `IssueList`, `IssueCard`), and `api.js` for centralized API requests.
- **What I independently verified:** Reviewed the plan to make sure it stayed scoped to the frontend without modifying `server` or `.env`, then tested creating issues, advancing statuses, deleting issues, and submitting invalid forms against the API. When a session expiration (`Not authenticated`) interrupted plan submission, I signed back in and resent the prompt.
- **Outcome:** Functional React frontend connected to the backend API.

### 4. History Timeline
- **How Code0 helped:** Added an expandable history toggle, history list in `IssueCard`, and supporting CSS styles.
- **What I independently verified:** Checked the diff to confirm only `IssueCard.jsx` and `App.css` changed, and verified that creation and status-change entries display timestamps in newest-first order.
- **Outcome:** Each issue card shows its activity history timeline.

### 5. Refactoring and Testing the Status Rules
- **How Code0 helped:** Extracted `canChangeStatus` into `utils/statusRules.js` and generated tests using Node's built-in test runner.
- **What I independently verified:** Reviewed the diff, ran `npm test`, temporarily broke the rule to confirm tests fail and reverted, and restarted the server to verify `open -> resolved` remained blocked.
- **Outcome:** Status transition logic is isolated in its own module and covered by automated tests.

## What I built myself
- The `assignee` and `dueDate` fields in the model and controller
- Server-side validation that prevents issues from being created directly as resolved
- Dashboard summary counts, status/priority/assignee filters, search, and overdue highlighting, tested across UI states and API responses
- Layout and component structure refinements, verified in the browser against backend state updates
- Debugging and resolving setup, environment, and workflow issues listed below

## Challenges I faced
- **`bad auth` from MongoDB:** my connection string still had the `< >` placeholders around the password.
  I removed them and added the database name.
- **`Cannot POST /api/issues`:** the routes file didn't exist yet. Later an old server was still running,
  so I learned that Node must be restarted after backend changes.
- **Atlas refused the connection** after my network changed. I added my new IP under Network Access.
- **A workflow bug** in the generated code: issues could be created as resolved. I found it while reviewing and fixed it.
- **Code0's session expired** during one task. I signed in again and resent the prompt.

## Known limitations
- No login or user roles, so anyone can change any issue
- Search and filtering run in the browser, not on the server
- Tests cover the status rules only; the API endpoints were tested manually
- Not deployed, so it runs locally only

## Future improvements
Login with roles (only developers can change status), deployment to the cloud, and server-side search.