# Eldib & Co — Security Dashboard

React + Firebase app for tracking M365 Business Premium security implementation.
Per-step notes saved to Firestore. Progress syncs across all devices.

---

## Stack

| Layer      | Technology          |
|------------|---------------------|
| Frontend   | React 18 + Vite     |
| Auth       | Firebase Auth (Email/Password) |
| Database   | Firebase Firestore  |
| Styling    | Inline styles + CSS variables |

---

## Firestore Data Structure

```
users/
  {userId}/
    data/
      progress/
        completed: { "p0-0": true, "p1-3": true, ... }
        updatedAt: "2026-04-19T17:30:00.000Z"
      notes/
        notes: {
          "p0-0": { text: "Used PowerShell instead of portal", savedAt: "19/04/2026 17:30" },
          "p1-0": { text: "CA-003 ON — tested with 3 admins OK",  savedAt: "19/04/2026 18:00" }
        }
        updatedAt: "2026-04-19T18:00:00.000Z"
```

---

## Setup — Step by Step

### Step 1 — Firebase Project

1. Go to https://console.firebase.google.com
2. Click **Add project** → name it `eldib-security-dashboard`
3. Disable Google Analytics (not needed) → **Create project**

---

### Step 2 — Enable Authentication

1. In Firebase Console → **Authentication** → **Get started**
2. **Sign-in method** tab → **Email/Password** → Enable → **Save**

---

### Step 3 — Enable Firestore Database

1. Firebase Console → **Firestore Database** → **Create database**
2. Select **Production mode** → choose region closest to Egypt:
   - `europe-west1` (Belgium) or `me-west1` (Tel Aviv) if available
3. Click **Enable**

---

### Step 4 — Set Firestore Security Rules

In Firebase Console → Firestore → **Rules** tab, paste:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/data/{document} {
      allow read, write: if request.auth != null
                         && request.auth.uid == userId;
    }
  }
}
```

Click **Publish**. This ensures each user can only access their own data.

---

### Step 5 — Get Firebase Config

1. Firebase Console → **Project settings** (gear icon)
2. Scroll to **Your apps** → **Add app** → Web (`</>`)
3. Register app name: `eldib-dashboard` → **Register app**
4. Copy the `firebaseConfig` object values

---

### Step 6 — Configure Environment

```bash
# In the project root:
cp .env.example .env
```

Edit `.env` and fill in your values:

```env
VITE_FIREBASE_API_KEY=AIzaSy...
VITE_FIREBASE_AUTH_DOMAIN=eldib-security-dashboard.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=eldib-security-dashboard
VITE_FIREBASE_STORAGE_BUCKET=eldib-security-dashboard.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789012
VITE_FIREBASE_APP_ID=1:123456789012:web:abc123def456
```

---

### Step 7 — Install and Run

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Open http://localhost:5173

---

## Deploying to Production (Firebase Hosting)

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login
firebase login

# Initialize hosting in project root
firebase init hosting
# → Use existing project: eldib-security-dashboard
# → Public directory: dist
# → Single-page app: Yes
# → Overwrite index.html: No

# Build and deploy
npm run build
firebase deploy
```

Your app will be live at: `https://eldib-security-dashboard.web.app`

---

## Project Structure

```
src/
├── main.jsx              # React entry point
├── index.css             # Global styles + CSS variables
├── firebase.js           # Firebase init (reads from .env)
├── App.jsx               # Root — auth routing + layout
├── data/
│   ├── phases.js         # All 10 phases, 61 steps, badge config
│   └── concepts.js       # Concepts map data
├── hooks/
│   ├── useAuth.js        # Firebase Auth state + login/register/logout
│   ├── useProgress.js    # Step completion state ↔ Firestore real-time sync
│   └── useNotes.js       # Per-step notes ↔ Firestore real-time sync
└── components/
    ├── Login.jsx          # Login / Register / Reset password screens
    ├── Header.jsx         # Top bar: stats + user email + sign out
    ├── ProgressStrip.jsx  # Overall progress bar
    ├── Badge.jsx          # CA/Intune/Defender/DNS/Purview/Entra badges
    ├── ViewTabs.jsx       # Tab navigation
    └── views/
        ├── PhasesView.jsx    # Collapsible phases + checkboxes
        ├── StepByStep.jsx    # Step guide + per-step notes
        ├── ConceptsView.jsx  # Concepts map grid
        ├── PendingView.jsx   # Uncompleted steps only
        └── Legend.jsx        # Color legend footer
```

---

## Adding More Steps

Edit `src/data/phases.js` — each step follows this shape:

```js
{
  id:     'p1-8',          // must be unique
  name:   'Step title',
  desc:   'What to do',
  badge:  'ca',            // ca | intune | defender | dns | purview | entra | free
  effort: '15 min',
}
```

No other files need to change.
