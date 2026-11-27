# CareBridge Medical — Doctor Appointment Booking System

A complete, responsive healthcare appointment booking platform implemented as **two independent frontend applications**:

1. **React JS Application** (`react-app/`): Modern functional components, JSX, custom hooks (`useState`, `useEffect`, `useCallback`), React Router DOM, Standard CSS, CSS Modules, and inline styling.
2. **AngularJS 1.x Application** (`angularjs-app/`): Classic AngularJS 1.8.3 architecture featuring modules, `ngRoute` routing, dependency-injected services (`DataService`, `DoctorService`, `AppointmentService`), isolated-scope reusable directives, controllers, and two-way data binding (`ng-model`, `ng-repeat`, `ng-if`, `ng-click`).

---

## Project Structure

```text
doctor-booking-system/
├── react-app/
│   ├── src/
│   │   ├── components/
│   │   │   ├── AppointmentCard.jsx
│   │   │   ├── AppointmentForm.jsx
│   │   │   ├── ConfirmationModal.jsx
│   │   │   ├── DoctorCard.jsx & DoctorCard.module.css
│   │   │   ├── DoctorList.jsx
│   │   │   ├── DoctorProfile.jsx
│   │   │   ├── FilterPanel.jsx
│   │   │   ├── Footer.jsx
│   │   │   ├── Navbar.jsx & Navbar.module.css
│   │   │   ├── SearchBar.jsx
│   │   │   └── TimeSlotSelector.jsx & TimeSlotSelector.module.css
│   │   ├── pages/
│   │   │   ├── HomePage.jsx
│   │   │   ├── DoctorsPage.jsx
│   │   │   ├── DoctorDetailsPage.jsx
│   │   │   ├── BookAppointmentPage.jsx
│   │   │   └── MyAppointmentsPage.jsx
│   │   ├── services/apiService.js
│   │   ├── hooks/
│   │   │   ├── useDoctors.js
│   │   │   └── useAppointments.js
│   │   ├── styles/
│   │   │   ├── global.css
│   │   │   └── theme.js
│   │   ├── utils/
│   │   │   ├── dateUtils.js
│   │   │   └── validators.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
├── angularjs-app/
│   ├── app/
│   │   ├── controllers/
│   │   │   ├── HomeController.js
│   │   │   ├── DoctorsController.js
│   │   │   ├── DoctorDetailsController.js
│   │   │   ├── BookingController.js
│   │   │   └── AppointmentsController.js
│   │   ├── services/
│   │   │   ├── DataService.js
│   │   │   ├── DoctorService.js
│   │   │   └── AppointmentService.js
│   │   ├── directives/
│   │   │   ├── navBarDirective.js
│   │   │   ├── doctorCardDirective.js
│   │   │   ├── timeSlotDirective.js
│   │   │   └── appointmentCardDirective.js
│   │   ├── views/
│   │   │   ├── home.html
│   │   │   ├── doctors.html
│   │   │   ├── doctor-details.html
│   │   │   ├── book-appointment.html
│   │   │   ├── my-appointments.html
│   │   │   └── templates/
│   │   └── css/styles.css
│   ├── vendor/
│   │   ├── angular.min.js
│   │   └── angular-route.min.js
│   ├── app.js
│   ├── index.html
│   ├── server.js
│   └── package.json
└── README.md
```

---

## Running the React JS Application

```bash
cd doctor-booking-system/react-app
npm install
npm run dev
```

Then open `http://localhost:5173` in your browser.

To build the React application for production:

```bash
npm run build
npm run preview
```

---

## Running the AngularJS 1.x Application

The AngularJS application bundles `angular.min.js` and `angular-route.min.js` locally in `vendor/` and includes a zero-dependency Node static server (`server.js`).

```bash
cd doctor-booking-system/angularjs-app
npm start
```

Then open `http://localhost:8080` in your browser.

*(Optional: you may also run `npm install` inside `angularjs-app/` if you wish to inspect the npm `angular` and `angular-route` dependencies directly, or open `index.html` using any static file server such as VS Code Live Server.)*

---

## Core Features Implemented in Both Applications

- **Dashboard / Home**: Welcome hero with instant doctor search, medical specialization shortcuts, featured physicians, and upcoming confirmed visits.
- **Doctors Directory**: Real-time search by physician name or specialization plus department filter buttons.
- **Doctor Details**: Physician education, residency, clinical bio, consultation fee, and interactive date & time slot availability.
- **Appointment Booking**: Validated patient form (name, email, phone, doctor, date, time slot, optional visit reason) with live double-booking prevention and booking confirmation.
- **My Appointments**: Status filter tabs (`All`, `Confirmed`, `Cancelled`), dynamic appointment rescheduling, and cancellation that immediately releases occupied slots back to availability.
- **Persistence**: Simulated asynchronous REST API backed by `localStorage` (`carebridge_appointments_v1`).
