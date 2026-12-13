# Code0 Usage Notes - DevDesk

## Activity 1: Understanding the project
- Asked Code0: Explain this project's structure and what server.js does
- How it helped: Gave a quick map of the files and spotted that server.js imports a routes file that didn't exist yet
- What I checked myself: Compared its answer with my own code; confirmed in the folder that routes/issueRoutes.js was missing
- Outcome: Knew what to build next; added a start script
- Screenshot: screenshots/activity1.png

## Activity 2: Building the issue API
- Asked Code0: Create the controller and routes for create, list, update and delete with a server-enforced status flow (open -> in-progress -> resolved) and history entries
- How it helped: Generated issueController.js, issueRoutes.js and the model changes, and showed each file change for approval
- What I checked myself: Reviewed each change before allowing it; tested with PowerShell: created an issue, listed it, and confirmed that open -> resolved is rejected with an error
- Outcome: Working CRUD API with status rules and history
- Screenshot: screenshots/activity2.png