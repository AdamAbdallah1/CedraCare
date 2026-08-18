import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { getClinic } from "../services/clinics.services";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [clinicId, setClinicId] = useState(null);
  const [clinic, setClinic] = useState(null);
  const [role, setRole] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!mounted) return;

      try {
        setLoading(true);

        if (!u) {
          setUser(null);
          setClinicId(null);
          setClinic(null);
          setRole(null);
          setLoading(false);
          return;
        }

        setUser(u);

        const userRef = doc(db, "users", u.uid);
        const userSnap = await getDoc(userRef);
        const userData = userSnap.exists() ? userSnap.data() : null;

        const resolvedClinicId = userData?.clinicId || u.uid;
        const resolvedRole = userData?.role || "owner";

        setClinicId(resolvedClinicId);
        setRole(resolvedRole);

        // IMPORTANT: resolve clinic profile
        const clinicData = await getClinic(resolvedClinicId);
        setClinic(clinicData);

      } catch (err) {
        console.error("AuthContext error:", err);
        setUser(null);
        setClinicId(null);
        setClinic(null);
        setRole(null);
      } finally {
        if (mounted) setLoading(false);
      }
    });

    return () => {
      mounted = false;
      unsub();
    };
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        clinicId,
        clinic,   // NEW (IMPORTANT)
        role,
        loading,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);