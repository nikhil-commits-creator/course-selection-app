# Katy ISD 4-year course planner: plan v4

**Goal:** a short survey writes each student's first 4-year plan, for all Katy ISD high schools. Target: 1,000 users by spring 2029.

## Order of work
- First lock the MVP; extras only after it works end to end.
- MVP: accounts, survey, previous courses, generated plan, editing, catalog.
- Extras, in this order: GPA preview, "too much?" warning, difficulty tags, advice articles and tutorial, plan comparison, printable plan, transcript paste, themes.

## Dates
- Dec 17 to 31: finalize the survey, plan rules and data shapes; load last year's catalog.
- Jan 1 to 17: build the MVP; swap in the new catalog when it appears (about January).
- Jan 18 to 31: extras, feature freeze about Jan 25, testing.
- Feb 1: enter LVHS courses. Feb 2: go live.

## Roles
- Rohan: front end and UI. You: plan logic, database and accounts.
- First, write together the data shapes and the functions the UI calls.
- Rohan builds screens on fake data until your logic is ready.
- One branch per task, GitHub pull requests, the other reads each one.
- Shared CLAUDE.md in the repo so both Claude sessions follow the same rules.

## GPA rules (confirmed)
- AP and KAP 5.0, dual credit 4.5, academic 4.0; each letter grade down is minus 1.0 (B is 4.0, 3.5, 3.0).
- Calculated every semester. A failed course earns no credit.
- Preview (low priority): assume all A's, let the student switch to B's and see the effect.

## Accounts
- Student portal and parent portal, email and password through Neon Auth.
- Survey works before sign-up; an account saves the plan.
- Parent links with an invite code from the student.
- Parents can edit the plan too (my reading of your answer; please confirm). Both can edit, so the last save wins and we show who changed it.
- Collect little: no student ID or transcript text stored; delete-account and a privacy page.

## Coming back each year
- Use is concentrated in course selection season, so make the return trip easy.
- An 8th grader's plan becomes an editable 9th and 10th grade plan, with real grades added.
- A yearly "update your plan" email in January, only if they opt in.
- Keep old plan versions so they can see how their thinking changed.

## Difficulty tags
- AP and KAP only; Easy, Medium, Difficult, Very Difficult; shown as a rough guide.

## Testers
- Jordan High School 9th and 10th graders, plus a few juniors and seniors.

## More questions (answer under each)
1. Please confirm: should parents be able to edit the plan, or only view it?
2. When you wrote "KAP exists in the catalog": are there other levels (honors, on-level, pre-AP) I should list as course levels?
3. Do you want parents to have any approval step, like SchooLinks, or is that outside our app?
4. Is the transcript on your transcript or on SchooLinks? What does a pasted one look like (send it with the catalog)?
5. Who owns the GitHub repo and Neon project, and do you both have accounts?
6. Do you want a name or a domain picked now, or after the MVP?
