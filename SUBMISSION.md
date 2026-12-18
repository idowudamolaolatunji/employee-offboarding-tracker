# Dokitami Skills Assessment: Vibe / Claude Coding

**Name:** Idowu Olatunji
**Date:** Thursday 17 December 2026
**Time started:** 22:06  **Time finished:** 22:30
**Stack used:** React 19 + Vite, plain CSS, localStorage (no backend)
**Claude / AI tool used:** Claude (Claude Code)
**App / Repo:** https://github.com/idowudamolaolatunji/employee-offboarding-tracker

## 1. How to run

```
npm install
npm run dev
```

Then open the local address Vite prints (for example http://localhost:5173). Data is kept in the browser's localStorage, so it survives a refresh.

## 2. Key Claude prompts (in order)

**Prompt 1: scaffold, data model, add employee, checklist, auto status**
> Build a Mini Employee Offboarding Tracker as a single-page React app with Vite (JavaScript). No backend, plain CSS. Remove the Vite demo boilerplate. Structure: lib/storage.js (localStorage, never crash on empty or corrupted data), lib/status.js (pure getStatus function), hooks/useEmployees.js, components EmployeeForm, EmployeeCard, ClearanceChecklist; App only composes them. Employee: id, name, department, exit type (Resignation / Termination / End of Contract / Other), last working day, clearances (Handover, Manager, IT, Admin, Finance, HR, each Done or Pending, default Pending), final pay, pay date. Validate the form with inline errors, not alerts. Status rules: Not Started = none Done; In Progress = some Done; Ready for Final Pay = all six Done but pay not recorded; Closed = all Done and pay amount and date recorded. Coloured status badge per status. Data persists on refresh, no fake data, friendly empty state. Run the build to confirm it compiles and report anything you're unsure about.

**Prompt 2: review fixes, final pay, dashboard, filters**
> Fix the corrupted-storage data-loss bug (back up unreadable data, don't save on first render) and replace the template README. Then add: Final Pay (NGN) and Pay Date on each card, reject negative amounts, blank stays empty and never becomes 0 (so it can't wrongly close a case), naira formatting, and always show the exact Management note. Dashboard: total exits, fully cleared count, total final pay, safe with an empty list. Filters by Status and Department; totals use all employees; show "Showing X of Y" and a no-matches message. Keep calculations in a pure helper file, run build and lint, and test the helpers with blank, zero, negative and empty data.

**Prompt 3: review fixes, bonus features, polish**
> Two fixes, then bonus and polish. Fix: a typo in final pay must not wipe the saved amount; keep the last valid value and show the error. Fix: with a status filter on, a card must not vanish the moment HR ticks a clearance. Add: search by name or department; edit employee reusing the same form without resetting clearances or pay; overdue flag when the last working day has passed (local date, not UTC) and the case isn't Closed, plus an overdue count; delete with a confirm step. Polish: clear labels, status colours (grey, amber, blue, green), yellow editable inputs, focus states, works at 375px wide with 44px buttons. Build, lint and test the new helpers (today, yesterday, tomorrow).

After each prompt I reviewed the code Claude wrote before sending the next one; the fixes in prompts 2 and 3 come from those reviews.

## 3. What Claude got wrong, and how I fixed it

1. **Data loss on corrupted storage.** Claude's loader returned an empty list when saved data couldn't be read, and the save effect then ran on first render and wrote that empty list over the old data, wiping it. I had it back up unreadable data to a separate key and only save after a real change.
2. **Leftover template.** Claude left Vite's demo README in the project. I had it replaced with a real README (what it is, how to run, the status rules).
3. **A typo wiped saved pay.** In prompt 2, typing an invalid amount cleared the saved final pay, so one slip lost real data. I had it keep the last valid amount and show the error instead.
4. **Cards vanished mid-click.** With a status filter on, ticking a clearance changed the status and the card disappeared instantly, which would confuse an HR user. Claude now keeps edited cards visible, marked "No longer matches filter", until the filters change.
5. **Blank pay becoming 0.** I flagged up front that an empty pay box must stay empty, not 0, otherwise a case would close with no pay recorded; Claude handles that and tests it.

## 4. What I'd add with one more hour

1. Export to CSV / Excel so HR can share the list with Finance.
2. An activity history per employee (who marked each clearance and when).
3. Automated component tests (Vitest + Testing Library) and a browser test of the full add → clear → pay → close flow.
4. A small backend (NestJS + a database) with logins, so data is shared across HR staff instead of living in one browser.
5. Reminders for overdue cases and printable clearance forms.
