# Attendance Website (Firebase + GitHub Pages)

Students sign in on `index.html` from any device. Lecturers sign in on `lecturer.html`
with an email and password and see everyone who attended, live.

Files: `index.html`, `lecturer.html`, `firebase-config.js`, `firestore.rules`

## One-time setup (about 10 minutes, free)

### 1. Create a Firebase project
1. Go to https://console.firebase.google.com and click **Add project**.
2. Skip Google Analytics (not needed).

### 2. Turn on the database
1. **Build > Firestore Database > Create database**.
2. Choose a location close to you, then **Start in production mode**.

### 3. Turn on lecturer sign-in
1. **Build > Authentication > Get started**.
2. Under **Sign-in method**, enable **Email/Password**.
3. Under **Users > Add user**, create an account (email + password) for each lecturer.

### 4. Publish the security rules
1. Open `firestore.rules` and replace the example emails with your lecturers' emails.
2. In **Firestore Database > Rules**, paste the whole file and click **Publish**.

These rules mean: anyone can add an attendance record, but only listed lecturers can read them.
Nobody can edit or delete records from the website.

### 5. Connect the website to your project
1. **Project settings (gear icon) > General > Your apps > Web (`</>`)**, register an app.
2. Copy the `firebaseConfig` values into `firebase-config.js`.

### 6. Allow your GitHub site to sign in
**Authentication > Settings > Authorized domains > Add domain**:
`your-username.github.io`

### 7. Publish on GitHub
1. Upload all files to a GitHub repository.
2. **Settings > Pages**, choose the `main` branch and root folder, then save.
3. Open `https://your-username.github.io/repo-name/`.

## Notes
- Adding a new lecturer: create the user in Authentication **and** add their email to
  `firestore.rules`, then publish the rules again.
- A student cannot sign in twice on the same day with the same telephone number.
- Open the site through GitHub Pages (or a local web server), not by double-clicking the
  file, because the page uses JavaScript modules.
- The free Firebase plan is plenty for a class attendance register.
