// js/auth.js
// Handles Firebase Auth — Google sign-in + email/password
// Used on all pages for nav state + protected features

import {
  getAuth,
  onAuthStateChanged,
  signInWithPopup,
  GoogleAuthProvider,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";

import { getFirestore, doc, setDoc, getDoc, serverTimestamp }
  from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";

// Wait for firebase-init.js to run first
const auth = getAuth();
const db   = getFirestore();

// ── Auth state observer (runs on every page) ──
onAuthStateChanged(auth, async (user) => {
  const btnLogin  = document.getElementById('btn-login');
  const btnLogout = document.getElementById('btn-logout');
  const nameEl    = document.getElementById('nav-user-name');

  if (user) {
    if (btnLogin)  btnLogin.classList.add('hidden');
    if (btnLogout) btnLogout.classList.remove('hidden');
    if (nameEl) {
      nameEl.textContent = user.displayName || user.email?.split('@')[0] || 'Friend';
      nameEl.classList.remove('hidden');
    }
    // Ensure user doc exists in Firestore
    await ensureUserDoc(user);
    // Store uid for other modules
    window.__KC_USER = user;
    // Fire a custom event so other modules can react
    document.dispatchEvent(new CustomEvent('kc:auth', { detail: user }));
  } else {
    if (btnLogin)  btnLogin.classList.remove('hidden');
    if (btnLogout) btnLogout.classList.add('hidden');
    if (nameEl)    nameEl.classList.add('hidden');
    window.__KC_USER = null;
    document.dispatchEvent(new CustomEvent('kc:auth', { detail: null }));
  }
});

// ── Create user doc on first sign-in ──
async function ensureUserDoc(user) {
  const ref = doc(db, 'users', user.uid);
  const snap = await getDoc(ref);
  if (!snap.exists()) {
    await setDoc(ref, {
      displayName: user.displayName || '',
      email: user.email || '',
      watched: [],
      watchlist: [],
      nextWatch: null,
      soulCard: null,
      createdAt: serverTimestamp()
    });
  }
}

// ── Google Sign-In ──
export async function signInWithGoogle() {
  const provider = new GoogleAuthProvider();
  try {
    await signInWithPopup(auth, provider);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

// ── Email Sign-In ──
export async function signInEmail(email, password) {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

// ── Email Register ──
export async function registerEmail(email, password) {
  try {
    await createUserWithEmailAndPassword(auth, email, password);
    return { ok: true };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}

// ── Sign Out (called from navbar button) ──
window.authSignOut = async function() {
  await signOut(auth);
  window.location.href = '/index.html';
};

export { auth };
