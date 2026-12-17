# Mini Employee Offboarding Tracker

A small single-page React app (Vite, plain JavaScript and CSS) for tracking departing employees through exit clearance and final pay. There is no backend: data is kept in the browser's `localStorage`, so it survives a page refresh.

## Running it

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Other scripts: `npm run build` (production build to `dist/`), `npm run lint`, `npm run preview`.

## Features

- Add an employee with name, department, exit type and last working day (all required).
- Clearance checklist per employee: Handover, Manager, IT, Admin, Finance, HR, each Done or Pending.
- Final pay amount (NGN) and pay date per employee. A blank amount means "not recorded"; negative or invalid amounts are rejected and the last valid amount is kept.
- Edit an employee's details (clearances and final pay are kept) or delete them after a confirmation.
- Overdue flag: last working day is before today (local date) and the case is not Closed.
- Dashboard: total exits, fully cleared, overdue and total final pay, calculated across all employees.
- Search by name or department, and filter by status and department. A card you edit stays visible (marked "No longer matches filter") until you change the filters.
- Works on phones down to 375px wide.

## Status rules

| Status | Rule |
| --- | --- |
| Not Started | No clearance is Done. |
| In Progress | At least one clearance is Done, but not all six. |
| Ready for Final Pay | All six clearances are Done, but the final pay amount or pay date is not yet recorded. |
| Closed | All six clearances are Done and both final pay amount and pay date are recorded. |

"Fully cleared" on the dashboard counts employees who are Ready for Final Pay or Closed.

## Storage

Data is saved under the `localStorage` key `offboarding.employees`. If the stored value can't be read, it is copied to `offboarding.employees.backup` before anything is saved over it.
