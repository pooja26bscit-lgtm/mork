/* Markiva — Student Account & Authentication Security Module
 * Uses Web Crypto API (SHA-256 + per-user random salt), brute-force lockout,
 * email/password validation, and per-user isolated progress storage.
 * Note: Client-side local storage is used because Markiva is a static web app
 * without a backend server; swap this adapter for a server API in production.
 */

(() => {
  "use strict";

  const USERS_KEY = "markiva_accounts_v1";
  const SESSION_LOCAL_KEY = "markiva_session_local_v1";
  const SESSION_TEMP_KEY = "markiva_session_temp_v1";
  const LOCKOUT_KEY = "markiva_login_lockout_v1";
  const MAX_ATTEMPTS = 5;
  const LOCKOUT_MS = 30 * 1000;

  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function bytesToHex(buf) {
    return Array.from(new Uint8Array(buf))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  function randomHex(byteCount = 16) {
    const arr = new Uint8Array(byteCount);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(arr);
    } else {
      for (let i = 0; i < arr.length; i++) arr[i] = Math.floor(Math.random() * 256);
    }
    return bytesToHex(arr);
  }

  async function hashSecret(secret, salt) {
    const input = `${salt}:${secret}`;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const enc = new TextEncoder().encode(input);
      // Key-stretching rounds via iterated SHA-256
      let digest = await window.crypto.subtle.digest("SHA-256", enc);
      for (let i = 0; i < 600; i++) {
        digest = await window.crypto.subtle.digest("SHA-256", digest);
      }
      return bytesToHex(digest);
    }
    // Fallback deterministic hash only if SubtleCrypto is unavailable on insecure origins
    let h1 = 0xdeadbeef;
    let h2 = 0x41c6ce57;
    for (let i = 0; i < input.length; i++) {
      const ch = input.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (h2 >>> 0).toString(16).padStart(8, "0") + (h1 >>> 0).toString(16).padStart(8, "0");
  }

  function loadJson(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(storage, key, value) {
    try {
      storage.setItem(key, JSON.stringify(value));
    } catch {}
  }

  function getUsers() {
    return loadJson(localStorage, USERS_KEY, []);
  }

  function saveUsers(users) {
    saveJson(localStorage, USERS_KEY, users);
  }

  function getLockouts() {
    return loadJson(localStorage, LOCKOUT_KEY, {});
  }

  function saveLockouts(data) {
    saveJson(localStorage, LOCKOUT_KEY, data);
  }

  function normalizeEmail(email) {
    return String(email || "").trim().toLowerCase();
  }

  function validateEmail(email) {
    return EMAIL_RE.test(normalizeEmail(email));
  }

  function evaluatePassword(pw) {
    const s = String(pw || "");
    const checks = {
      length: s.length >= 8,
      upper: /[A-Z]/.test(s),
      lower: /[a-z]/.test(s),
      number: /\d/.test(s),
      symbol: /[^A-Za-z0-9]/.test(s)
    };
    const score = Object.values(checks).filter(Boolean).length;
    let label = "Too weak";
    if (score >= 5) label = "Very strong";
    else if (score === 4) label = "Strong";
    else if (score === 3) label = "Fair";
    else if (score === 2) label = "Weak";
    return { checks, score, label, isValid: checks.length && checks.number && (checks.upper || checks.lower) };
  }

  function getLockoutRemainingMs(email) {
    const key = normalizeEmail(email);
    const map = getLockouts();
    const rec = map[key];
    if (!rec || !rec.until) return 0;
    const rem = rec.until - Date.now();
    if (rem <= 0) {
      delete map[key];
      saveLockouts(map);
      return 0;
    }
    return rem;
  }

  function recordFailedAttempt(email) {
    const key = normalizeEmail(email);
    const map = getLockouts();
    const rec = map[key] || { count: 0, until: 0 };
    rec.count += 1;
    if (rec.count >= MAX_ATTEMPTS) {
      rec.until = Date.now() + LOCKOUT_MS;
      rec.count = 0;
    }
    map[key] = rec;
    saveLockouts(map);
    return rec;
  }

  function clearFailedAttempts(email) {
    const key = normalizeEmail(email);
    const map = getLockouts();
    if (map[key]) {
      delete map[key];
      saveLockouts(map);
    }
  }

  function createSession(user, remember) {
    const token = randomHex(24);
    const session = {
      token,
      userId: user.id,
      email: user.email,
      name: user.name,
      grade: user.grade || "Student",
      issuedAt: Date.now()
    };
    localStorage.removeItem(SESSION_LOCAL_KEY);
    sessionStorage.removeItem(SESSION_TEMP_KEY);
    if (remember) {
      saveJson(localStorage, SESSION_LOCAL_KEY, session);
    } else {
      saveJson(sessionStorage, SESSION_TEMP_KEY, session);
    }
    return session;
  }

  function getSession() {
    const sess = loadJson(sessionStorage, SESSION_TEMP_KEY, null) || loadJson(localStorage, SESSION_LOCAL_KEY, null);
    if (!sess || !sess.userId || !sess.token) return null;
    // Verify the referenced account still exists
    const user = getUsers().find((u) => u.id === sess.userId);
    if (!user) {
      logout();
      return null;
    }
    return {
      ...sess,
      name: user.name,
      email: user.email,
      grade: user.grade || "Student"
    };
  }

  function logout() {
    localStorage.removeItem(SESSION_LOCAL_KEY);
    sessionStorage.removeItem(SESSION_TEMP_KEY);
  }

  async function register({ name, email, password, confirmPassword, grade, securityQuestion, securityAnswer, remember }) {
    const cleanName = String(name || "").trim();
    const cleanEmail = normalizeEmail(email);
    const cleanAnswer = String(securityAnswer || "").trim().toLowerCase();

    if (cleanName.length < 2) {
      return { ok: false, error: "Please enter your full name (at least 2 characters)." };
    }
    if (!validateEmail(cleanEmail)) {
      return { ok: false, error: "Please enter a valid email address (e.g. student@school.edu)." };
    }
    const pwCheck = evaluatePassword(password);
    if (!pwCheck.isValid) {
      return { ok: false, error: "Password must be at least 8 characters and include a letter and a number." };
    }
    if (password !== confirmPassword) {
      return { ok: false, error: "Passwords do not match. Please re-enter carefully." };
    }
    if (!securityQuestion || cleanAnswer.length < 2) {
      return { ok: false, error: "Please choose a security question and enter a recovery answer." };
    }

    const users = getUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: "An account with this email already exists. Please sign in instead." };
    }

    const salt = randomHex(16);
    const answerSalt = randomHex(16);
    const passwordHash = await hashSecret(password, salt);
    const answerHash = await hashSecret(cleanAnswer, answerSalt);

    const newUser = {
      id: "usr_" + randomHex(8),
      name: cleanName,
      email: cleanEmail,
      grade: String(grade || "High School Student").trim(),
      salt,
      passwordHash,
      securityQuestion,
      answerSalt,
      answerHash,
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);
    const session = createSession(newUser, Boolean(remember));
    return { ok: true, session };
  }

  async function login({ email, password, remember, grade }) {
    const cleanEmail = normalizeEmail(email);
    if (!validateEmail(cleanEmail)) {
      return { ok: false, error: "Please enter a valid email address." };
    }
    if (!password) {
      return { ok: false, error: "Please enter your password." };
    }

    const remaining = getLockoutRemainingMs(cleanEmail);
    if (remaining > 0) {
      const secs = Math.ceil(remaining / 1000);
      return { ok: false, locked: true, remainingMs: remaining, error: `Too many failed attempts. Try again in ${secs}s.` };
    }

    const users = getUsers();
    const userIdx = users.findIndex((u) => u.email === cleanEmail);
    const user = userIdx !== -1 ? users[userIdx] : null;
    if (!user) {
      const rec = recordFailedAttempt(cleanEmail);
      const left = Math.max(0, MAX_ATTEMPTS - rec.count);
      if (rec.until > Date.now()) {
        return { ok: false, locked: true, remainingMs: LOCKOUT_MS, error: "Too many failed attempts. Login locked for 30 seconds." };
      }
      return { ok: false, error: `Invalid email or password. (${left} attempt${left === 1 ? "" : "s"} left before temporary lock.)` };
    }

    const computed = await hashSecret(password, user.salt);
    if (computed !== user.passwordHash) {
      const rec = recordFailedAttempt(cleanEmail);
      const left = Math.max(0, MAX_ATTEMPTS - rec.count);
      if (rec.until > Date.now()) {
        return { ok: false, locked: true, remainingMs: LOCKOUT_MS, error: "Too many failed attempts. Login locked for 30 seconds." };
      }
      return { ok: false, error: `Invalid email or password. (${left} attempt${left === 1 ? "" : "s"} left before temporary lock.)` };
    }

    clearFailedAttempts(cleanEmail);
    if (grade && String(grade).trim()) {
      users[userIdx].grade = String(grade).trim();
      saveUsers(users);
    }
    const session = createSession(users[userIdx], Boolean(remember));
    return { ok: true, session };
  }

  function getSecurityQuestion(email) {
    const cleanEmail = normalizeEmail(email);
    if (!validateEmail(cleanEmail)) return null;
    const user = getUsers().find((u) => u.email === cleanEmail);
    return user ? user.securityQuestion : null;
  }

  async function resetPassword({ email, securityAnswer, newPassword, confirmPassword }) {
    const cleanEmail = normalizeEmail(email);
    const cleanAnswer = String(securityAnswer || "").trim().toLowerCase();
    const users = getUsers();
    const idx = users.findIndex((u) => u.email === cleanEmail);
    if (idx === -1) {
      return { ok: false, error: "No account found with that email address." };
    }
    const user = users[idx];
    const checkAns = await hashSecret(cleanAnswer, user.answerSalt);
    if (checkAns !== user.answerHash) {
      return { ok: false, error: "Security answer does not match our records." };
    }
    const pwCheck = evaluatePassword(newPassword);
    if (!pwCheck.isValid) {
      return { ok: false, error: "New password must be at least 8 characters and include a letter and a number." };
    }
    if (newPassword !== confirmPassword) {
      return { ok: false, error: "New passwords do not match." };
    }

    const newSalt = randomHex(16);
    users[idx].salt = newSalt;
    users[idx].passwordHash = await hashSecret(newPassword, newSalt);
    saveUsers(users);
    clearFailedAttempts(cleanEmail);
    return { ok: true };
  }

  async function changePassword({ currentPassword, newPassword, confirmPassword }) {
    const sess = getSession();
    if (!sess) return { ok: false, error: "You must be signed in." };
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === sess.userId);
    if (idx === -1) return { ok: false, error: "Account not found." };

    const currHash = await hashSecret(currentPassword, users[idx].salt);
    if (currHash !== users[idx].passwordHash) {
      return { ok: false, error: "Your current password is incorrect." };
    }
    const pwCheck = evaluatePassword(newPassword);
    if (!pwCheck.isValid) {
      return { ok: false, error: "New password must be at least 8 characters and include a letter and a number." };
    }
    if (newPassword !== confirmPassword) {
      return { ok: false, error: "New passwords do not match." };
    }

    const newSalt = randomHex(16);
    users[idx].salt = newSalt;
    users[idx].passwordHash = await hashSecret(newPassword, newSalt);
    saveUsers(users);
    return { ok: true };
  }

  function updateGrade(grade) {
    const sess = getSession();
    if (!sess) return { ok: false, error: "You must be signed in." };
    const clean = String(grade || "").trim();
    if (!clean) return { ok: false, error: "Invalid grade." };
    const users = getUsers();
    const idx = users.findIndex((u) => u.id === sess.userId);
    if (idx === -1) return { ok: false, error: "Account not found." };
    users[idx].grade = clean;
    saveUsers(users);
    return { ok: true, grade: clean };
  }

  function hasAnyAccount() {
    return getUsers().length > 0;
  }

  window.MarkivaAuth = {
    SECURITY_QUESTIONS: [
      "What was the name of your first school?",
      "What is your favorite historical monument?",
      "What city were you born in?",
      "What is the name of a favorite teacher?"
    ],
    validateEmail,
    evaluatePassword,
    getSession,
    hasAnyAccount,
    getLockoutRemainingMs,
    getSecurityQuestion,
    register,
    login,
    resetPassword,
    changePassword,
    updateGrade,
    logout
  };
})();
