# 🌿 MindEase — Mental Health Support Web App

A beginner-friendly full-stack mental health support application built with:
- **Frontend**: Pure HTML, CSS, JavaScript
- **Backend**: Node.js + Express.js
- **Database**: MySQL

---

## 📁 Folder Structure

```
mental-health-app/
│
├── backend/
│   ├── config/
│   │   └── db.js                  ← MySQL connection setup
│   ├── controllers/
│   │   ├── authController.js      ← Signup / Login / Logout logic
│   │   ├── moodController.js      ← Save & get moods
│   │   ├── journalController.js   ← Save, get & delete journals
│   │   └── affirmationController.js ← Random affirmation
│   ├── routes/
│   │   ├── authRoutes.js          ← /api/signup, /api/login, etc.
│   │   ├── moodRoutes.js          ← /api/mood
│   │   ├── journalRoutes.js       ← /api/journal
│   │   └── affirmationRoutes.js   ← /api/affirmation
│   ├── package.json
│   └── server.js                  ← Main server entry point
│
├── frontend/
│   ├── style.css                  ← Shared stylesheet
│   ├── nav.js                     ← Shared navbar + session check
│   ├── index.html                 ← Login page
│   ├── signup.html                ← Signup page
│   ├── dashboard.html             ← Dashboard (after login)
│   ├── mood.html                  ← Mood tracker
│   ├── journal.html               ← Journal
│   ├── breathing.html             ← Breathing exercise
│   ├── affirmation.html           ← Affirmations
│   └── help.html                  ← Helplines (India)
│
└── database_setup.sql             ← MySQL table creation script
```

---

## ⚙️ Setup Instructions

### Step 1 — Install Node.js
Download from https://nodejs.org (LTS version recommended).

### Step 2 — Install MySQL
Download from https://dev.mysql.com/downloads/mysql/ and install.
Remember your root password!

### Step 3 — Set up the Database

Open MySQL Workbench or your terminal and run:

```sql
mysql -u root -p
```

Then paste and run the contents of `database_setup.sql`, OR run:

```bash
mysql -u root -p < database_setup.sql
```

This will create the `mental_health_db` database and all tables.

### Step 4 — Configure Database Password

Open `backend/config/db.js` and update line 10:

```js
password: 'yourpassword',   // ← Replace with your actual MySQL password
```

### Step 5 — Install Node.js Dependencies

```bash
cd backend
npm install
```

This installs: express, mysql2, bcryptjs, express-session, cors, nodemon.

### Step 6 — Start the Server

```bash
# Normal start:
node server.js

# OR with auto-restart on file changes (development):
npx nodemon server.js
```

You should see:
```
✅ Server running at http://localhost:3000
```

### Step 7 — Open the App

Visit: **http://localhost:3000**

You'll see the Login page. Click "Create one" to sign up first!

---

## 🔌 API Endpoints

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| POST   | /api/signup           | Register a new user                |
| POST   | /api/login            | Log in                             |
| POST   | /api/logout           | Log out                            |
| GET    | /api/check-session    | Check if user is logged in         |
| POST   | /api/mood             | Save a mood entry                  |
| GET    | /api/mood             | Get all moods for logged-in user   |
| POST   | /api/journal          | Save a journal entry               |
| GET    | /api/journal          | Get all journal entries            |
| DELETE | /api/journal/:id      | Delete a specific journal entry    |
| GET    | /api/affirmation      | Get a random affirmation           |

---

## 🛠️ Troubleshooting

**"Cannot connect to server"** → Make sure you ran `node server.js`

**"Access denied for user 'root'"** → Check the password in `config/db.js`

**"Unknown database 'mental_health_db'"** → Run `database_setup.sql` first

**Port already in use** → Change `const PORT = 3000` in `server.js` to 3001

---

## 📦 npm Packages Used

| Package         | Purpose                                      |
|-----------------|----------------------------------------------|
| express         | Web server framework                         |
| mysql2          | Connect to MySQL database                    |
| bcryptjs        | Hash passwords securely                      |
| express-session | Keep users logged in (sessions)              |
| cors            | Allow cross-origin requests                  |
| nodemon         | Auto-restart server during development       |

---

## 💡 Features

- ✅ User Signup & Login (bcrypt password hashing)
- ✅ Session-based authentication (express-session)
- ✅ Mood Tracker with emoji UI + history table
- ✅ Daily Journal with add/delete entries
- ✅ Breathing Exercise (Box, 4-7-8, Simple Calm) with animation
- ✅ Affirmations with Favourites (saved to localStorage)
- ✅ India Mental Health Helplines page
- ✅ Responsive design (works on mobile too)

---

*Built with 💚 for student learning purposes.*
