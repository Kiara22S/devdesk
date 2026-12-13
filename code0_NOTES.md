# Code0 Usage Notes - DevDesk

## Activity 1: Understanding the project
- Asked Code0: Explain this project's structure and what server.js does
- How it helped: Gave a quick map of the files and spotted that server.js imports a routes file that didn't exist yet
- What I checked myself: Compared its answer with my own code; confirmed in the folder that routes/issueRoutes.js was missing
- Outcome: Knew what to build next; added a start script
- Screenshot: ![Activity 1 - project explanation](screenshots/Activity1.png)
              ![Activity 1 - continued](screenshots/activity1.2.png)
              ![Activity 1 - continued](screenshots/activity1.3.png)

## Activity 2: Building the issue API
- Asked Code0: Create the controller and routes for create, list, update and delete with a server-enforced status flow (open -> in-progress -> resolved) and history entries
- How it helped: Generated issueController.js, issueRoutes.js and the model changes, and showed each file change for approval
- What I checked myself: Reviewed each change before allowing it; tested with PowerShell: created an issue, listed it, and confirmed that open -> resolved is rejected with an error
- Outcome: Working CRUD API with status rules and history
- Screenshot: ![Activity 2 - API tests](screenshots/activity2.png)
              ![Activity 2 - continued](screenshots/activity2.1.png)

## Activity 3: Building the React frontend
- Asked Code0: Create a Vite React app in a client folder that lists issues from my API, has a form to create issues, shows only the valid next status button on each issue, supports delete, and shows API error messages
- How it helped: Wrote an implementation plan first, then scaffolded the Vite app and the components (App, IssueForm, IssueList, IssueCard) and an api.js file that keeps the API URL in one place
- What I checked myself: Read the plan before approving it and checked it didn't touch the server folder or .env; ran the app against my API and tested creating an issue, moving it through the statuses, deleting it, and submitting an invalid form
- Challenge: Code0's session expired during the task ("Not authenticated"), so the plan could not be submitted; I signed in again and resent the prompt
- Outcome: Working frontend connected to my backend
- Screenshot: ![Activity 3 - React frontend](screenshots/activity3.png)

## Activity 4: History timeline
- Asked Code0: Add an expandable History section to IssueCard that lists the issue's history entries, newest first
- How it helped: Wrote the toggle and the history list in IssueCard and the CSS for it
- What I checked myself: Reviewed the diff to confirm only IssueCard.jsx and App.css changed; tested that created and status-change entries appear with dates and that the newest shows first
- Outcome: Each issue now shows its activity timeline
- Screenshot: ![Activity 4 - history timeline](screenshots/activity4.png)

## Activity 5: Refactoring and testing the status rules
- Asked Code0: Move the status transition rule into its own module and write automated tests for it using Node's built-in test runner
- How it helped: Extracted canChangeStatus into utils/statusRules.js and generated tests for valid and invalid transitions
- What I checked myself: Reviewed the diff; ran npm test; temporarily broke the rule to confirm the tests fail, then reverted; restarted the API and re-tested that open -> resolved is still rejected
- Outcome: The status logic is isolated and covered by automated tests
- Screenshot: ![Activity 5 - passing tests](screenshots/activity5.png)