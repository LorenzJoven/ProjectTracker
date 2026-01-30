# ProjTrack

A web-based Project Tracker application built with Vite + React and Firebase.  
The application allows authenticated users to manage their own projects using full CRUD functionality with real-time updates.

---

## Features

### User Authentication
- Firebase Email/Password authentication
- Secure login and logout
- Users can only access projects they created

### Project Management (CRUD)
- Create projects using a structured form
- Read and display projects in a real-time dashboard
- Update project details and project status
- Delete projects with confirmation

### Project Form Fields
Both **Add Project** and **Edit Project** use the same vertically structured form layout.

**Fields included:**
- **Project Title** (required)
- **Purpose / Description** (optional)
- **Category** (optional)
- **Dates** (optional start and end dates)
- **Status** (Pending or Done)

### Real-Time Updates
- Firestore real-time listeners automatically update the UI when data changes

### Theme Support
- Light mode is the default
- Optional dark mode toggle

---

## Tech Stack

**Frontend**
- Vite
- React
- Tailwind CSS

**Backend**
- Firebase Firestore
- Firebase Authentication (Email/Password)

---

## Firestore Security Rules

The following Firestore security rules ensure that users can only access
projects they created.

```js
rules_version = '2';

service cloud.firestore {
  match /databases/{database}/documents {

    match /projects/{projectId} {

      // Create: user must be authenticated and own the data
      allow create: if request.auth != null
        && request.resource.data.uid == request.auth.uid;

      // Read: only the project owner can read
      allow read: if request.auth != null
        && resource.data.uid == request.auth.uid;

      // Update: only the project owner can update
      allow update: if request.auth != null
        && resource.data.uid == request.auth.uid;

      // Delete: only the project owner can delete
      allow delete: if request.auth != null
        && resource.data.uid == request.auth.uid;
    }
  }
}

**DEMO:** [Drive folder]("https://drive.google.com/drive/folders/1vwf6PcifN-31F-ySCUVTSqwxlYuir8bo")
