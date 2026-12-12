# CampusCare — Smart Complaint Tracking System

CampusCare is a campus complaint management prototype developed for a Full Stack Development lab. Students can register, log in, submit complaints, and track their status. An admin dashboard supports reviewing complaints, updating statuses, and adding remarks.

The project includes a **Node.js and Express backend** for registration and login, with an **HTML, Tailwind CSS, and JavaScript frontend**. User accounts are stored in a server-side JSON file, while complaint records are stored in the browser's `localStorage`.

## Features

### Student Portal

- Student registration and login with input validation.
- Complaint submission with a title, description, category, and priority.
- Generated ticket IDs and search by ticket ID or title.
- Status filters and dashboard counts for Pending, In Progress, and Resolved complaints.
- Rule-based suggestions for priority, department, and expected response time.
- Optional location capture with a Google Maps link.
- Image preview before submission; only the filename is saved with the complaint.
- Ticket ID copying and browser notifications, where supported and permitted.
- Status timeline and admin remarks.
- Rating and feedback for the latest complaint after it is resolved.

### Admin Portal

- Admin login using an existing account.
- Complaint search, status filtering, and summary counts.
- Complaint details with location links and student feedback.
- Status updates and admin remarks.

### Complaint Categories

Classroom, Laboratory, Wi-Fi, Library, Canteen, Transport, and Maintenance.

## Technology Stack

| Component | Technology |
| --- | --- |
| Frontend | HTML5, Tailwind CSS via CDN, CSS3, JavaScript |
| Backend | Node.js, Express 5 |
| Account storage | `data/users.json` |
| Complaint storage | Browser `localStorage` |
| Browser APIs | Geolocation, File/Object URL, Notifications, Clipboard, Fullscreen |

## Getting Started

### Prerequisites

- Node.js and npm installed; Node.js 24 is suitable for this project.
- A modern web browser.
- Internet access to install dependencies and load Tailwind CSS from its CDN.

### 1. Download the project

```bash
git clone https://github.com/varshinirb04/CampusCare.git
cd CampusCare
```

Alternatively, download and extract the repository ZIP, then open a terminal in the extracted folder. If you already have the project locally, open a terminal in its root folder.

### 2. Install dependencies

```bash
npm install
```

### 3. Start the server

```bash
npm start
```

Expected terminal output:

```text
CampusCare running at http://localhost:3000
```

### 4. Open the application

Visit **[http://localhost:3000](http://localhost:3000)**.

Keep the terminal running while using the application. Press **Ctrl+C** to stop the server.

No database installation, environment variables, or frontend build step is required. The server uses port `3000`, configured in `server.js`.

## Using the Application

1. Open the home page and navigate to the login page.
2. Choose student registration and create an account. The name must contain at least three characters using only letters/spaces, and the password must contain at least six characters.
3. Submit a complaint from the student portal. Use a title of at least five characters and a description of at least twenty characters.
4. Open `/login.html`, choose the admin login option, and sign in with an admin account configured in `data/users.json`. There is no admin registration screen.
5. Review the complaint, change its status, and add a remark.
6. Sign in as the student again to view the updated status. Feedback is available for the latest complaint once it is resolved.

For this demonstration, use the **same browser profile and site address** for both roles. Complaints are stored locally and shared across accounts using that browser's storage. Reload an open dashboard to see changes made on another page.

## Project Structure

```text
CampusCare/
├── data/
│   └── users.json          # Student and admin account records
├── public/
│   ├── index.html          # Landing page
│   ├── login.html          # Login and student registration
│   ├── student.html        # Student complaint portal
│   ├── admin.html          # Admin dashboard
│   └── js/
│       ├── login.js        # Calls registration and login APIs
│       ├── script.js       # Complaint storage and student features
│       └── admin.js        # Admin review, status updates, and remarks
├── routes/
│   └── authRoutes.js       # Express registration and login routes
├── server.js               # Express server and static file hosting
├── package.json            # Dependencies and start command
├── package-lock.json       # Dependency lockfile
└── README.md
```

## Backend API

The Express server serves the frontend from `public/` and exposes these JSON endpoints:

| Method | Endpoint | Request fields | Purpose |
| --- | --- | --- | --- |
| POST | `/api/register` | `name`, `email`, `password`, `confirmPassword` | Validate and save a new student account |
| POST | `/api/login` | `role`, `email`, `password` | Check student/admin credentials and return a redirect path |

For login, `role` must be `student` or `admin`. Successful responses include `success`, `role`, and `redirect`; student responses also include the student's name and email. Error responses include `success: false` and a message.

## Current Implementation

- Registration and login run on the Express backend. The server reads and writes accounts in `data/users.json`.
- Complaint submission, status updates, remarks, and feedback run in frontend JavaScript and persist in `localStorage`. There is no complaint API or shared complaint database yet.
- Complaint records do not synchronize across browsers or devices and are not separated by student account. Clearing site storage removes the local complaints.
- Selected images are previewed locally. Image contents are not uploaded or saved.
- Login compares plaintext passwords in the JSON file. Portal access checks use browser storage; server-side sessions and authorization are not implemented. This is an educational prototype.

## Troubleshooting

| Issue | What to do |
| --- | --- |
| `Cannot find module 'express'` | Run `npm install` in the project root. |
| `EADDRINUSE` on port 3000 | Stop the existing process using that port or change `PORT` in `server.js` and visit the new port. |
| Login does not work when opening an HTML file directly | Start the Express server and access the app through `http://localhost:3000`. |
| Account API returns a server error | Check that `data/users.json` exists, contains a valid JSON array, and is writable for registration. |
| Admin dashboard does not show a submitted complaint | Use the same browser profile and exact site address used for submission, then reload the page. |
| Styling does not load | Check the internet connection and access to the Tailwind CSS CDN. |

## Hosting

The repository can be uploaded directly to GitHub. Running the complete application requires a Node.js server that executes `npm start` and supports writing the account JSON file. A static host alone cannot run the registration and login backend.

## Future Improvements

- Store complaints and accounts in a database.
- Add password hashing, server-side sessions, and role-based authorization.
- Associate each complaint with its student account.
- Implement backend APIs for complaint management and image uploads.
- Synchronize status updates across users and devices.
