Firebase setup guide
====================

This project uses Firebase Auth and Firestore. Follow these steps to create a new Firebase project and configure the app.

1. Create Firebase project
   - Visit https://console.firebase.google.com/
   - Click "Add project" and follow the wizard. Use a project id like `amaz-<your-id>`.

2. Enable Authentication
   - In the Firebase Console, go to Authentication -> Sign-in method.
   - Enable "Email/Password" provider.

3. Create a Web App
   - In Project Settings (gear icon) -> General -> Your apps -> Add app -> Web
   - Register the app and copy the config values.

4. Enable Firestore
   - In the Firebase Console, go to Firestore Database and create a database in the desired location.

5. Firestore rules for development
   - Use permissive rules while testing, then tighten them before production.
   - Example permissive rules (developer only):

```
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if true;
    }
  }
}
```

6. Add environment variables
   - Create a `.env` file in the project root with the following values (from the Web App config):

```
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

7. Create a test user
   - In Firebase Console -> Authentication -> Users -> Add user. Use an email and password you control.

8. Run the app
   - npm install
   - npm run dev

9. Test login and tickets
   - Login with the test user. The app will create a `users/{uid}` document on first login (if rules allow).

If you want, I can perform code changes to make the app show detailed Firebase errors in the UI.
