import { initializeApp, getApp, getApps } from "firebase/app";

import {
  getFirestore,
  collection,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  arrayUnion,
} from "firebase/firestore";
import {
  initializeAuth,
  getAuth,
  // @ts-ignore - getReactNativePersistence is EXPORTED in the RN entry point for firebase/auth.
  getReactNativePersistence,
} from "firebase/auth";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { Platform } from "react-native";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_FIREBASE_API_KEY,
  authDomain: "vanrealm-84582.firebaseapp.com",
  projectId: "vanrealm-84582",
  storageBucket: "vanrealm-84582.firebasestorage.app",
  messagingSenderId: process.env.EXPO_PUBLIC_FIREBASE_SENDER,
  appId: process.env.EXPO_PUBLIC_FIREBASE_WEB_ID,
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();

export const db = getFirestore(app);

// Use initializeAuth with AsyncStorage persistence to ensure login sessions survive app reloads on Mobile.
// For Web, we use the standard getAuth which defaults to browser persistence.
export const auth =
  Platform.OS === "web"
    ? getAuth(app)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });

export type IdentificationRecord = {
  imageUrl: string;
  timestamp: string;
  result?: any;
};

export type UserProfile = {
  username: string;
  useremail: string;
  bookmarks: string[];
  identificationRecords?: IdentificationRecord[];
};

export const usersCollection = collection(db, "users");
export const plantsCollection = collection(db, "plants");

export async function createUserProfile(id: string, profile: UserProfile) {
  const docRef = doc(usersCollection, id);
  await setDoc(docRef, profile, { merge: true });
  return docRef;
}

export async function getUserProfile(id: string) {
  const docRef = doc(usersCollection, id);
  const snapshot = await getDoc(docRef);
  if (!snapshot.exists()) return null;
  return snapshot.data() as UserProfile;
}

export async function addIdentificationToUser(
  id: string,
  record: IdentificationRecord,
) {
  const docRef = doc(usersCollection, id);
  await updateDoc(docRef, {
    identificationRecords: arrayUnion(record),
  });
}
