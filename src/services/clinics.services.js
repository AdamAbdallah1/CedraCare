import { db } from "../lib/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

/**
 * GET CLINIC PROFILE
 */
export const getClinic = async (clinicId) => {
  const ref = doc(db, "clinics", clinicId);
  const snap = await getDoc(ref);

  if (!snap.exists()) {
    return null;
  }

  return {
    id: snap.id,
    ...snap.data(),
  };
};

/**
 * CREATE CLINIC (used on signup)
 */
export const createClinic = async (clinicId, data) => {
  return await setDoc(doc(db, "clinics", clinicId), {
    name: data.name || "My Clinic",
    ownerId: data.ownerId,
    createdAt: Date.now(),
    settings: {
      language: "en",
      timezone: "UTC",
    },
  });
};