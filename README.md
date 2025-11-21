# Doctor Appointment Booking UI

A responsive React application for booking, reviewing, editing, and cancelling doctor appointments. Users fill out a Material UI form, receive inline validation feedback, and see a live list of submitted appointments rendered as cards.

## ✨ Features
- **Appointment Form:** Required patient, doctor, department, date, time, visit type, consent; optional email and notes. Built with MUI inputs plus `@mui/x-date-pickers` and `dayjs` with future-date and clinic-hours guards.
- **Inline Validation:** Phone number (10 digits), email format, consent confirmation, helper texts, disabled submit until valid; reset clears values and errors.
- **Success Feedback:** Snackbar confirms bookings or edits, form auto-resets on success.
- **Appointment Cards:** MUI cards show doctor + department, date/time, patient info, visit type/status chips, optional notes, and actions.
- **Edit & Cancel:** Edit repopulates the form (smooth scroll to top) while cancel opens a confirmation dialog before deleting.
- **Responsive Layout:** Form card on top, divider, and grid of 1–3 columns depending on screen width.

## 🛠️ Tech Stack
- React + Vite
- Material UI (`@mui/material`, `@mui/icons-material`, `@emotion/react`, `@emotion/styled`)
- `@mui/x-date-pickers` + `dayjs`

## 🚀 Getting Started

```bash
# install dependencies
npm install

# start dev server
npm run dev

# build for production
npm run build

# preview production build
npm run preview
```

Open the dev server URL (Vite defaults to `http://localhost:5173`, or whichever free port it selects) to use the UI.

## 🧭 Usage Flow
1. Complete the appointment form — submit activates once required fields are valid.
2. Successful submission clears the form and adds a new appointment card below.
3. Use the edit icon on a card to modify its details (form is pre-filled).
4. Use the delete icon to cancel (confirmation dialog prevents accidental removal).

## 📁 Project Structure
```
src/
	components/
		AppointmentForm.jsx  # Form logic, validation, snackbar feedback
		AppointmentCard.jsx  # MUI card displaying appointment details & actions
	App.jsx                 # Theme, layout, state management for appointments
```

## 📜 License
This project is distributed without a specific license; adapt or extend it as needed for your clinic or demo use case.
