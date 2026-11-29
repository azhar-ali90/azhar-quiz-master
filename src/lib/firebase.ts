import { initializeApp, getApps, getApp, type FirebaseApp } from "firebase/app";
import {
  getFirestore,
  collection,
  addDoc,
  query,
  orderBy,
  limit,
  onSnapshot,
  serverTimestamp,
  type Firestore,
  type Timestamp,
  type Unsubscribe,
} from "firebase/firestore";

export const firebaseConfig = {
  apiKey: "AIzaSyAzpwIMU_ltMhiiOf2_AnSQEl8YvDUjCVA",
  authDomain: "://firebaseapp.com",
  projectId: "azhar-quiz-app",
  storageBucket: "azhar-quiz-app.firebasestorage.app",
  messagingSenderId: "374469340524",
  appId: "1:374469340524:web:aa45c2eea338ed259b1749",
  measurementId: "G-XC63P2M524",
};

export const LEADERBOARD_COLLECTION = "leaderboard";

export interface LeaderboardEntry {
  id: string;
  name: string;
  score: number;
  totalQuestions: number;
  timestampMs: number;
}

let cachedDb: Firestore | null = null;

function getDb(): Firestore {
  if (cachedDb) return cachedDb;
  const app: FirebaseApp = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
  cachedDb = getFirestore(app);
  return cachedDb;
}

export async function saveLeaderboardScore(params: {
  name: string;
  score: number;
  totalQuestions: number;
}): Promise<string> {
  const db = getDb();
  const docRef = await addDoc(collection(db, LEADERBOARD_COLLECTION), {
    name: params.name.trim(),
    score: params.score,
    totalQuestions: params.totalQuestions,
    timestamp: serverTimestamp(),
    createdAtMs: Date.now(),
  });
  return docRef.id;
}

function extractTimestampMs(data: Record<string, unknown>): number {
  const ts = data["timestamp"] as Timestamp | number | undefined;
  if (ts && typeof ts === "object" && "toMillis" in ts && typeof ts.toMillis === "function") {
    return ts.toMillis();
  }
  if (typeof ts === "number" && Number.isFinite(ts)) {
    return ts;
  }
  const createdAtMs = data["createdAtMs"];
  if (typeof createdAtMs === "number" && Number.isFinite(createdAtMs)) {
    return createdAtMs;
  }
  const createdAt = data["createdAt"] as Timestamp | number | undefined;
  if (createdAt && typeof createdAt === "object" && "toMillis" in createdAt && typeof createdAt.toMillis === "function") {
    return createdAt.toMillis();
  }
  return Date.now();
}

export function subscribeLeaderboard(
  onData: (entries: LeaderboardEntry[]) => void,
  onError: (error: Error) => void,
): Unsubscribe {
  const db = getDb();
  const q = query(collection(db, LEADERBOARD_COLLECTION), orderBy("score", "desc"), limit(50));

  return onSnapshot(
    q,
    (snapshot) => {
      const entries: LeaderboardEntry[] = snapshot.docs.map((doc) => {
        const data = doc.data() as Record<string, unknown>;
        return {
          id: doc.id,
          name: typeof data["name"] === "string" && data["name"].trim() ? data["name"].trim() : "Anonymous",
          score: typeof data["score"] === "number" ? data["score"] : 0,
          totalQuestions: typeof data["totalQuestions"] === "number" ? data["totalQuestions"] : 10,
          timestampMs: extractTimestampMs(data),
        };
      });
      entries.sort((a, b) => b.score - a.score || b.timestampMs - a.timestampMs);
      onData(entries);
    },
    (err) => {
      onError(err instanceof Error ? err : new Error("Failed to load leaderboard"));
    },
  );
}