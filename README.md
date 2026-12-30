# Markiva — Interactive Heritage Learning App for Students

**Markiva** is a responsive, zero-build-step interactive world heritage learning studio created for students. Explore 12 iconic monuments spanning 4,500 years of history and 7 regions through curated stories, custom editorial illustrations, interactive maps, timelines, flashcards, adaptive quizzes, matching games, audio narration, and a persistent field journal.

## Key Features

- **Compulsory Secure Login Gate (with Standard / Std Selection)**: On first open/download, Markiva requires students to sign in with an **Email ID, Password, and School Standard (`Std 1`–`Std 12`, College, or Educator)** before accessing the app.
  - Per-user salted **SHA-256** key-stretched password hashing via the Web Crypto API (no plaintext passwords stored).
  - Brute-force protection: **5 failed login attempts** trigger a **30-second temporary lockout** with live countdown.
  - Forgot Password recovery using a hashed security question & answer, plus in-app **Change Password** and **Sign Out**.
  - **Per-account isolated progress** keyed by student ID.
- **Black & White Editorial Home Page (Mockup-Faithful Design)**:
  - High-contrast monochrome cards with crisp borders, `✓ Offline` status pill, and 4 primary navigation buttons: **Home Page**, **AI Mood**, **Bookmarks**, and **User Profile** (plus mobile 4-button bottom dock).
  - **Scan Heritage Bookmark**: Device camera preview, photo upload, or instant offline sample card recognition that automatically saves the scanned monument to Bookmarks and grants `+15 XP`.
  - **Featured Bookmark of the Day**: *The Ancient Silk Road Bookmark* (`★ Pick of the Week`, `✓ Saved Offline`, `5 min read`) with custom editorial line-art illustration.
  - **Activities & Quizzes**: Quick **60s Quiz**, **History Notes**, **Myth or Fact** interactive mini-game (`+20 XP`), and **AI Mood** assistant.
  - **School Standard (`Std 1`–`Std 12`) Adaptive Curriculum**: Home Page culture & heritage pillars, daily insights, and exam tips automatically adapt to the student's chosen Standard on login or from the Home/Profile selector.
- **Picture & Video Textbook Lessons**:
  - Dedicated **Visual Textbook Video Lessons** section on the Home Page with monument pictures, easy summaries, and linked YouTube educational searches.
  - Built-in **Animated Picture-Story Video Player** inside every lesson's **▶ Video & Visuals** tab (works 100% offline with Play/Pause, scene dots, and Ken Burns motion).
- **Explore Library, World Atlas, Timeline, Flashcards, Quiz Lab, Match Game & Journal**: Full interactive heritage suite covering 12 world monuments.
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

### Web App (100% Offline-First)
Open `index.html` directly in any modern browser, or serve it locally — `sw.js` pre-caches the entire app, Easy English lessons, quizzes, maps, and all 14 illustrations for **100% offline study**. All accounts and student progress persist locally in `localStorage` / `sessionStorage`.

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
