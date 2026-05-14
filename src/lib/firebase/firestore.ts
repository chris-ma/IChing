import { getAdminFirestoreInstance } from "./admin";
import { FullReading, SavedProfile } from "@/types/reading";
import { UserProfile } from "@/types/user";

export async function saveUser(uid: string, data: Partial<UserProfile>): Promise<void> {
  const db = getAdminFirestoreInstance();
  await db.collection("users").doc(uid).set(
    { ...data, updatedAt: new Date().toISOString() },
    { merge: true }
  );
}

export async function saveReading(
  uid: string,
  profileName: string,
  reading: FullReading
): Promise<string> {
  const db = getAdminFirestoreInstance();
  const doc = await db.collection("readings").add({
    uid,
    profileName,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    birthData: reading.birthData,
    chineseData: reading.chineseData,
    bazi: reading.bazi,
    hexagram: reading.hexagram,
    flyingStars: reading.flyingStars,
    fengShui: reading.fengShui,
    compatibility: reading.compatibility,
    taoWisdom: reading.taoWisdom,
    dominantElement: reading.dominantElement,
    aiReadings: reading.aiReadings ?? null,
  });
  return doc.id;
}

export async function updateReadingAI(
  readingId: string,
  aiReadings: FullReading["aiReadings"]
): Promise<void> {
  const db = getAdminFirestoreInstance();
  await db.collection("readings").doc(readingId).update({
    aiReadings,
    updatedAt: new Date().toISOString(),
  });
}

export async function getReading(
  readingId: string,
  uid: string
): Promise<FullReading | null> {
  const db = getAdminFirestoreInstance();
  const doc = await db.collection("readings").doc(readingId).get();
  if (!doc.exists) return null;
  const data = doc.data() as FullReading & { uid: string };
  if (data.uid !== uid) return null;
  return { ...data, id: doc.id };
}

export async function listUserReadings(uid: string): Promise<SavedProfile[]> {
  const db = getAdminFirestoreInstance();
  const snapshot = await db
    .collection("readings")
    .where("uid", "==", uid)
    .orderBy("createdAt", "desc")
    .limit(20)
    .get();

  return snapshot.docs.map((doc) => {
    const data = doc.data();
    return {
      id: doc.id,
      profileName: data.profileName ?? "My Reading",
      uid: data.uid,
      gregorianDate: data.birthData?.gregorianDate ?? "",
      zodiacAnimal: data.chineseData?.zodiacAnimal ?? "",
      zodiacEmoji: data.chineseData?.zodiacEmoji ?? "",
      chineseYearName: data.chineseData?.chineseYearName ?? "",
      dominantElement: data.dominantElement ?? "Wood",
      createdAt: data.createdAt ?? "",
    };
  });
}

export async function deleteReading(readingId: string, uid: string): Promise<boolean> {
  const db = getAdminFirestoreInstance();
  const doc = await db.collection("readings").doc(readingId).get();
  if (!doc.exists) return false;
  const data = doc.data() as { uid: string };
  if (data.uid !== uid) return false;
  await db.collection("readings").doc(readingId).delete();
  return true;
}
