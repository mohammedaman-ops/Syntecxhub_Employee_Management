# 🏢 Employee Management System — MERN Stack

> Syntecxhub Web Development Internship — Task 3, Project 3

## Tech Stack
- **Frontend**: React 18, Axios, React Hot Toast
- **Backend**: Node.js, Express.js
- **Database**: MongoDB Atlas (Cloud)
- **Architecture**: REST API

## Features
- ✅ Add, Edit, Delete, List employees (full CRUD)
- ✅ Search by name, email, role
- ✅ Filter by department and status
- ✅ Stats dashboard (total, active, inactive, avg salary)
- ✅ Form validation (frontend + backend)
- ✅ Responsive design
- ✅ Error handling throughout

---

## 🚀 Setup Instructions

### Step 1 — MongoDB Atlas
1. Go to [https://cloud.mongodb.com](https://cloud.mongodb.com) and create a free account
2. Create a new **Cluster** (free tier M0)
3. Under **Database Access**, create a user with username + password
4. Under **Network Access**, add IP `0.0.0.0/0` (allow all)
5. Click **Connect → Connect your application** → copy the connection string
6. Replace `<username>` and `<password>` in the connection string

### Step 2 — Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env and paste your MongoDB Atlas URI
npm run dev
```
Backend runs at: `http://localhost:5000`

### Step 3 — Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend runs at: `http://localhost:3000`

> The frontend proxies API requests to `localhost:5000` via `"proxy"` in package.json

---

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | /api/employees | Get all employees (with filters) |
| GET | /api/employees/stats | Get statistics |
| GET | /api/employees/:id | Get single employee |
| POST | /api/employees | Create employee |
| PUT | /api/employees/:id | Update employee |
| DELETE | /api/employees/:id | Delete employee |

### Query Parameters (GET /api/employees)
- `search` — search by name, email, role
- `department` — filter by department
- `status` — filter by Active/Inactive

---

## Project Structure
```
employee-management/
├── backend/
│   ├── controllers/employeeController.js
│   ├── models/Employee.js
│   ├── routes/employeeRoutes.js
│   ├── server.js
│   ├── .env.example
│   └── package.json
└── frontend/
    ├── public/index.html
    ├── src/
    │   ├── api/employees.js
    │   ├── components/
    │   │   ├── EmployeeForm.js
    │   │   ├── EmployeeTable.js
    │   │   ├── StatsCards.js
    │   │   └── DeleteModal.js
    │   ├── App.js
    │   ├── index.css
    │   └── index.js
    └── package.json
```

---

## GitHub Upload
Name your repository: `Syntecxhub_Employee_Management`
