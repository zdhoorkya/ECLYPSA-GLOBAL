import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";
import { getApp, getApps, initializeApp, type FirebaseApp } from "firebase/app";
import {
  addDoc,
  collection,
  getDocs,
  getFirestore,
  limit,
  orderBy,
  query,
  serverTimestamp,
  type Firestore,
} from "firebase/firestore";
import { getStorage, type FirebaseStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
  measurementId: process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID,
};

export const isFirebaseConfigured = Boolean(
  firebaseConfig.apiKey && firebaseConfig.projectId && firebaseConfig.appId,
);

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

if (isFirebaseConfigured) {
  app = getApps().length ? getApp() : initializeApp(firebaseConfig);
  db = getFirestore(app);
  storage = getStorage(app);
}

export { app, db, storage };

export async function initializeAnalytics(): Promise<Analytics | null> {
  if (!app || typeof window === "undefined" || !(await isSupported())) return null;
  return getAnalytics(app);
}

export type ContactFormPayload = {
  name: string;
  email: string;
  company: string;
  message: string;
};

export type NewsItem = {
  id: string;
  category: string;
  date: string;
  title: string;
  excerpt: string;
};

export type CareerItem = {
  id: string;
  location: string;
  title: string;
  type: string;
};

export async function submitContact(payload: ContactFormPayload) {
  if (!db) {
    throw new Error("Firebase is not configured. Add the public Firebase environment values.");
  }

  return addDoc(collection(db, "contactForms"), {
    ...payload,
    createdAt: serverTimestamp(),
    source: "website",
    status: "new",
  });
}

export async function fetchNews(): Promise<NewsItem[]> {
  if (!db) return [];

  const snapshot = await getDocs(
    query(collection(db, "news"), orderBy("publishedAt", "desc"), limit(6)),
  );

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...(document.data() as Omit<NewsItem, "id">),
  }));
}

export async function fetchCareers(): Promise<CareerItem[]> {
  if (!db) return [];

  const snapshot = await getDocs(
    query(collection(db, "careers"), orderBy("title", "asc"), limit(8)),
  );

  return snapshot.docs.map((document) => ({
    id: document.id,
    ...(document.data() as Omit<CareerItem, "id">),
  }));
}
