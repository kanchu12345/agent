# Firebase Live Visual Editor Setup — CEYLON VOYAGE SRI LANKA

Your website is already connected to Firebase project **`travel--agent`** via `js/firebase-cms.js`.

## How to Open the Live Editor
- Click **Admin Editor** in the website footer, **or**
- Press **`Ctrl + Shift + E`** anywhere on the homepage, **or**
- Open `/?edit=1` in your browser URL.

Once **Edit Mode** is **ON**:
- **Click any text** on the page to edit it directly inline.
- **Click any image** (or open **All Images** in the bottom toolbar for Hero slides & backgrounds) to upload a new photo or paste an image URL.
- Click **Save to Firebase** to publish live for all visitors.

---

## One-Time Firebase Console Setup (2 Minutes)

1. **Enable Cloud Firestore**
   - In Firebase Console (`travel--agent`) → **Build → Firestore Database → Create database**.
   - Paste these **Security Rules** (public read for visitors, authenticated admin write):
   ```
   rules_version = '2';
   service cloud.firestore {
     match /databases/{database}/documents {
       match /site_content/{docId} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```

2. **Enable Admin Login (Email/Password)**
   - Go to **Build → Authentication → Sign-in method → Email/Password → Enable**.
   - Go to **Users → Add user** and create your admin email & password.
   - Click **Admin Login** in the website's Live Editor toolbar to sign in.

3. **Enable Firebase Storage (Optional, for high-res photo uploads)**
   - Go to **Build → Storage → Get Started**.
   - Paste these **Storage Rules**:
   ```
   rules_version = '2';
   service firebase.storage {
     match /b/{bucket}/o {
       match /cms-images/{allPaths=**} {
         allow read: if true;
         allow write: if request.auth != null;
       }
     }
   }
   ```
   *(If Storage is not enabled yet, the Live Editor automatically optimizes uploaded images locally so image replacement still works immediately.)*
