import { initializeApp } from "firebase/app";
import {
  getAuth,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
} from "firebase/auth";
import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  query,
  where,
  orderBy,
  limit,
  serverTimestamp,
} from "firebase/firestore";
import { getStorage, ref, getDownloadURL } from "firebase/storage";

// ── Firebase Config (from .env) ───────────────────────────────
const firebaseConfig = {
  apiKey:            import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain:        import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId:         import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket:     import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId:             import.meta.env.VITE_FIREBASE_APP_ID,
};

// ── Initialize Firebase ───────────────────────────────────────
const app       = initializeApp(firebaseConfig);
export const auth    = getAuth(app);
export const db      = getFirestore(app);
export const storage = getStorage(app);

const googleProvider = new GoogleAuthProvider();

// ─────────────────────────────────────────────────────────────
// 🔐 AUTH HELPERS
// ─────────────────────────────────────────────────────────────

/**
 * Sign in with email and password
 */
export const loginWithEmail = async (email, password) => {
  const result = await signInWithEmailAndPassword(auth, email, password);
  return result.user;
};

/**
 * Register a new user with email and password
 */
export const registerWithEmail = async (email, password) => {
  const result = await createUserWithEmailAndPassword(auth, email, password);
  return result.user;
};

/**
 * Sign in with Google popup
 */
export const loginWithGoogle = async () => {
  const result = await signInWithPopup(auth, googleProvider);
  return result.user;
};

/**
 * Sign out the current user
 */
export const logout = async () => {
  await signOut(auth);
};

/**
 * Listen to auth state changes
 * @param {Function} callback - called with user object or null
 */
export const onAuthChange = (callback) => {
  return onAuthStateChanged(auth, callback);
};

// ─────────────────────────────────────────────────────────────
// 🕌 PLACES HELPERS
// ─────────────────────────────────────────────────────────────

/**
 * Get all places from Firestore
 * @param {string} category - optional filter
 */
export const fetchPlaces = async (category = "all") => {
  const placesRef = collection(db, "places");

  const q =
    category !== "all"
      ? query(placesRef, where("category", "==", category))
      : query(placesRef);

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

/**
 * Get a single place by Firestore document ID
 * @param {string} placeId
 */
export const fetchPlaceById = async (placeId) => {
  const docRef  = doc(db, "places", placeId);
  const docSnap = await getDoc(docRef);

  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
};

// ─────────────────────────────────────────────────────────────
// 💬 CHAT HISTORY HELPERS
// ─────────────────────────────────────────────────────────────

/**
 * Save a single chat message to Firestore
 * @param {string} sessionId
 * @param {string} role      - 'user' | 'assistant'
 * @param {string} message
 */
export const saveChatMessage = async (sessionId, role, message) => {
  await addDoc(collection(db, "chat_history"), {
    session_id: sessionId,
    role,
    message,
    timestamp: serverTimestamp(),
  });
};

/**
 * Load chat history for a session (last 50 messages)
 * @param {string} sessionId
 */
export const loadChatHistory = async (sessionId) => {
  const q = query(
    collection(db, "chat_history"),
    where("session_id", "==", sessionId),
    orderBy("timestamp", "asc"),
    limit(50)
  );

  const snapshot = await getDocs(q);
  return snapshot.docs.map((doc) => doc.data());
};

// ─────────────────────────────────────────────────────────────
// 🖼️ STORAGE HELPERS
// ─────────────────────────────────────────────────────────────

/**
 * Get a public download URL for a file in Firebase Storage
 * @param {string} filePath - e.g. 'places/badshahi_mosque.jpg'
 */
export const getImageURL = async (filePath) => {
  const imageRef = ref(storage, filePath);
  const url      = await getDownloadURL(imageRef);
  return url;
};

export default app;