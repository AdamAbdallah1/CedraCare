import { auth } from "../firebase";

/**
 * Safe UID getter for Firebase auth.
 * Designed for SaaS async environments (avoids race-condition crashes).
 */
export const getUID = () => {
  const user = auth.currentUser;

  if (!user) {
    // IMPORTANT:
    // Do NOT hard crash app flow in SaaS UI transitions
    console.error("[auth] No current user - auth state not ready yet");
    return null;
  }

  return user.uid;
};

/**
 * Strict UID getter (only for server-critical operations if needed later)
 */
export const requireUID = () => {
  const uid = getUID();

  if (!uid) {
    throw new Error("[auth] User not authenticated");
  }

  return uid;
};