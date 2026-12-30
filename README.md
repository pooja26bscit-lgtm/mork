# Markiva — Interactive Heritage Learning App for Students

**Markiva** is a responsive, zero-build-step interactive world heritage learning studio created for students. Explore 12 iconic monuments spanning 4,500 years of history and 7 regions through curated stories, custom editorial illustrations, interactive maps, timelines, flashcards, adaptive quizzes, matching games, audio narration, and a persistent field journal.

## Key Features

- **Compulsory Secure Login Gate**: On first open/download, Markiva requires students to sign in with an **Email ID & Password** (or create an account) before accessing the app — there is no guest bypass.
  - Per-user salted **SHA-256** key-stretched password hashing via the Web Crypto API (no plaintext passwords stored).
  - Email format validation, live password strength meter, and confirm-password verification.
  - Brute-force protection: **5 failed login attempts** trigger a **30-second temporary lockout** with live countdown.
  - Forgot Password recovery using a hashed security question & answer.
  - In-app **Account Menu** with initials avatar, **Change Password**, **Sign Out**, and "Keep me signed in" session toggle (`localStorage` vs `sessionStorage`).
  - **Per-account isolated progress**: each student account has its own separate XP, streaks, bookmarks, badges, flashcards, and field notes.
- **Explore Library**: Browse 12 world heritage sites with instant search, region filters, and historical era chips.
- **Featured Daily Monument & Progress Tracker**: Live student XP, levels (*Novice Explorer* → *Grand Historian*), daily streak, and course completion bar.
- **Interactive Lesson Modal**:
  - Student-friendly **Story** with Web Speech API **audio narration** (`Listen to Lesson`)
  - **Interactive Vocabulary** chips with instant definitions
  - **Architecture & Secrets** breakdown cards
  - **Site Timeline** milestones
  - **Field Notes** editor saved locally + citation copy helper
- **World Heritage Atlas**: Interactive SVG world map with pulsing pins color-coded by status (*To Explore*, *Learned*, *Selected*).
- **Chronological Timeline**: 4,500-year journey filterable by era from the Ancient World to the Early Modern period.
- **3D Flip-Card Flashcards**: Active recall study deck with keyboard shortcuts (`Space`, `←`, `→`), shuffle, and "Needs Review" filtering.
- **Interactive Quiz Lab**: Quick 5, Full 10, Ancient & Classical, and Site-specific quizzes with streaks, explanations, and missed-question review.
- **Heritage Match Challenge**: Playful monument-to-engineering-fact pairing game rewarding +60 XP.
- **My Learning Journal & Badges**: 8 unlockable student badges, regional mastery bars, saved bookmarks, field notes archive, and one-click `.txt` study summary export.
- **Theme Support**: Warm parchment light mode and museum night dark mode.

## Heritage Sites Included

1. **Taj Mahal** (Agra, India)
2. **Brihadeeswarar Temple** (Thanjavur, India)
3. **Great Pyramid of Giza** (Giza, Egypt)
4. **Petra** (Ma'an, Jordan)
5. **The Colosseum** (Rome, Italy)
6. **Parthenon & Acropolis** (Athens, Greece)
7. **Machu Picchu** (Cusco, Peru)
8. **Chichen Itza** (Yucatan, Mexico)
9. **Great Wall of China** (Northern China)
10. **Himeji Castle** (Hyogo, Japan)
11. **Angkor Wat** (Siem Reap, Cambodia)
12. **Great Mosque of Djenne** (Djenne, Mali)

## How to Run

### Web App
Open `index.html` directly in any modern browser — no build step or package installation required. All accounts and student progress persist locally in `localStorage` / `sessionStorage`.

### Android APK (Java + Gradle + Capacitor)
A ready-to-install debug APK built with **Java (JDK 21)**, **Capacitor 7**, and **Gradle** is available at:

- **[apk/Markiva-debug.apk](apk/Markiva-debug.apk)** (`com.markiva.heritage`, Android 7.0+ / API 24–37)

The native Android project lives in `android/`, including:
- `android/app/src/main/java/com/markiva/heritage/MainActivity.java` — Java entry point extending Capacitor's `BridgeActivity`, with WebView security hardening, deep lapis system bars, and double-back-to-exit navigation.
- Adaptive Markiva launcher icon (`res/drawable-v24/ic_launcher_foreground.xml` & `res/values/ic_launcher_background.xml`).

To rebuild the APK after editing web assets:
```bash
npm install
npm run sync:www
npx cap copy android
cd android
gradlew.bat assembleDebug
```
