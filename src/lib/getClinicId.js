import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

let cachedClinicId = null;

export const getClinicId = async () => {
  if (cachedClinicId) return cachedClinicId;

  const user = auth.currentUser;
  if (!user) throw new Error("No user authenticated");

  const snap = await getDoc(doc(db, "users", user.uid));
  const data = snap.data();

  const clinicId = data?.clinicId || user.uid;

  cachedClinicId = clinicId;

  return clinicId;
};

/**
 * optional: reset cache on logout
 */
export const resetClinicCache = () => {
  cachedClinicId = null;
};