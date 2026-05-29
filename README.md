# Aarogya Hospital Management System

An advanced hospital management dashboard built with HTML, CSS, JavaScript, Python, and SQLite.

## Features

- Live operations dashboard with KPIs and triage queue
- Patient registry with admission modal
- Doctor roster with clinical availability status
- Appointment scheduling
- Ward and bed capacity management
- Laboratory order tracking
- Pharmacy stock and reorder monitoring
- Billing ledger summary
- Analytics mode with visual charts
- Global search, responsive layout, and dark mode
- SQLite database persistence for patients, doctors, and appointments
- Local REST API served from `server.py`

## Run

```bash
npm start
```

Then open:

```text
http://localhost:4173
```

The app creates `hospital.db` automatically on first run and seeds starter hospital records.

## Database

Persistent data is stored in:

```text
hospital.db
```

Main tables:

- `patients`
- `doctors`
- `appointments`
- `wards`
- `labs`
- `pharmacy`
