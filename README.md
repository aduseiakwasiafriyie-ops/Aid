# Attendance Register

A free, mobile-friendly attendance website.

- **Students** open `index.html`, fill in Name, Course, Telephone and Level, and submit.
- **Lecturers** open `lecturer.html`, sign in with email and password, and see who attended
  (live), filter by date, course or level, print, and export to CSV.

Built with plain HTML/JavaScript and [Firebase](https://firebase.google.com) (Firestore database +
Authentication). It can be hosted free on GitHub Pages or Vercel.

## Files

| File | What it does |
|------|--------------|
| `index.html` | Student attendance form |
| `lecturer.html` | Lecturer login and attendance list |
| `firebase-config.js` | Your Firebase project settings |
| `firestore.rules` | Security rules (who can add or read records) |

## How it stays secure

- Students can **add** one record but cannot read, edit or delete any.
- Only lecturers listed in the `lecturers` collection can read the attendance list.
- The same telephone number cannot sign in twice on the same day.

## One-time setup (free, about 15 minutes)

### 1. Create a Firebase project
1. Go to <https://console.firebase.google.com> and click **Add project**.
2. Name it (for example `attendance`) and turn **off** Google Analytics.

### 2. Create the database
1. Open the menu: **Database > Firestore**, then **Create database**.
2. Choose a location close to you (it cannot be changed later).
3. Choose **Production mode** and click **Create**.
4. Do not enable scheduled backups (they need a paid plan).

### 3. Publish the security rules
1. Open **Firestore > Rules**.
2. Delete everything, paste the full contents of `firestore.rules`, and click **Publish**.

### 4. Turn on lecturer sign-in
1. Open **Security > Authentication > Get started**.
2. Under **Sign-in method**, enable **Email/Password** (leave "Email link" off) and **Save**.

### 5. Add your lecturers (repeat for each lecturer)
Always type emails in **lowercase**.

1. **Approve them:** Firestore > **Data** > **Start collection** (first time) or **Add document**.
   - Collection ID: `lecturers` (all lowercase)
   - Document ID: the lecturer's email, for example `mensah@school.edu.gh`
   - Add a field `name` (string) with their name.
2. **Create their login:** Authentication > **Users** > **Add user** with the same email and a password.
   Lecturers can change it later with **Forgot password?** on the login page.

### 6. Connect the website to your project
1. In Firebase, open **Project Overview**, click **Add app**, and choose the web icon `</>`.
2. Register the app (leave Firebase Hosting unticked).
3. Copy the values (`apiKey`, `authDomain`, `projectId`, and so on) into `firebase-config.js`.
   These values are safe to publish, because security comes from the rules.

### 7. Publish the website

**Option A: GitHub Pages (free)**
1. Upload all the files to a GitHub repository.
2. In Chrome (not the GitHub app), open the repository **Settings > Pages**.
3. Source: **Deploy from a branch**. Branch: `main`, folder `/ (root)`. Click **Save**.
4. After 1-2 minutes your site is at `https://YOUR-USERNAME.github.io/REPO-NAME/`.
   The repository name is case-sensitive.

**Option B: Vercel (free, shorter address)**
1. Sign up at <https://vercel.com> with GitHub and import this repository.
2. Set a short project name, leave the framework as **Other**, and click **Deploy**.
3. Your site is at `https://PROJECT-NAME.vercel.app/`.

Lecturers use the same address with `/lecturer.html` on the end, or the **Lecturer login** link at
the bottom of the student page.

> If a lecturer sees an "unauthorized domain" error, add your site's domain in Firebase under
> **Authentication > Settings > Authorized domains**.

## Using it

- **Students:** share the site link. Each student submits once per day.
- **Lecturers:** sign in, pick a date, and see who attended. Use **Export CSV** to save a copy to
  your laptop (opens in Excel or Google Sheets), or **Print** to save a PDF.
- Records are stored in Firebase under the `attendance` collection, so they are not lost when a
  page is closed. Export a CSV after each class as a backup.

## Troubleshooting

| Problem | Fix |
|---------|-----|
| **404 "There isn't a GitHub Pages site here"** | Use the full link including the repository name, and make sure Pages is turned on (step 7). |
| **"Setup needed" message** | Paste your real Firebase values into `firebase-config.js`. |
| **"This account is not approved as a lecturer"** | Check that the `lecturers` collection (lowercase) has a document whose ID is the lecturer's **lowercase** email, and that the latest rules are **published**. Wait a minute and sign in again. |
| **"Sign in failed"** | Check the email and password, or use **Forgot password?**. |
| **"Already signed in today"** | That telephone number has already been used today. |
| **Page does not load when opened from a file** | Open it through the website link, not by double-clicking the file. |

## Adding or removing a lecturer

- **Add:** do step 5 again (a `lecturers` document and a user in Authentication).
- **Remove:** delete their document from `lecturers` (they can no longer see attendance) and delete
  their user in Authentication.

## Cost

Firebase Spark (free), GitHub Pages (free) and Vercel Hobby (free, for non-commercial use) are
plenty for a class attendance register. Free plans can change, so check each provider's pricing page.

