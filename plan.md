# Katy ISD 4-year course planner: plan v5

**Goal:** a short survey writes each student's first 4-year plan, for all Katy ISD high schools. Target: 1,000 users by spring 2029.

## Order of work
- First lock the MVP; extras only after it works end to end.
- MVP: accounts, survey, previous courses, generated plan, editing, catalog.
- Extras, in this order: GPA preview, "too much?" warning, difficulty tags, advice articles and tutorial, plan comparison, printable plan, transcript paste, themes.
- After the MVP: pick a domain.

## Dates
- Dec 17 to 31: finalize the survey, plan rules and data shapes.
- Jan 1 to 17: build the MVP; load the new catalog when it appears.
- Jan 18 to 31: extras, feature freeze about Jan 25, testing.
- Feb 1: enter LVHS courses. Feb 2: go live.

## Roles and tools
- Rohan: front end and UI. You: plan logic, database and accounts.
- You own the GitHub repo and the Neon project; Rohan joins as collaborator.
- One branch per task, pull requests, the other reads each one.
- Shared CLAUDE.md so both Claude sessions follow the same rules.

## Course levels
- Only four: ACA (academic), KAP, AP and DC (dual credit).
- GPA scale: AP and KAP 5.0, DC 4.5, ACA 4.0; each letter down is minus 1.0; failed courses earn no credit.

## Accounts
- Student portal and parent portal, email and password through Neon Auth.
- Parent links with an invite code from the student.
- Parents can view and edit the plan; there is no approval step.
- Both can edit, so the last save wins and we show who changed it and when.
- Collect little: no student ID or transcript text stored; delete-account and a privacy page.

## Transcript paste (later)
- Source is Home Access Center. We read it in the browser and the student checks the result.

## Coming back each year
- An 8th grader's plan becomes an editable 9th and 10th grade plan with real grades added.
- Optional January "update your plan" email; old plan versions are kept.
