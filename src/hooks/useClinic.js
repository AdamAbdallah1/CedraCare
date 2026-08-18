import { useAuth } from "../context/AuthContext";

export function useClinic() {
  const { clinicId, user, loading } = useAuth();

  return {
    clinicId,
    user,
    loading,
    isReady: !!clinicId,
  };
}