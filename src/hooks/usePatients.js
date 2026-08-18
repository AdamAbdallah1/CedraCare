import { useEffect, useState } from "react";
import { getPatients } from "../services/patients.services";

export function usePatients() {
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    setLoading(true);
    const data = await getPatients();
    setPatients(data);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  return { patients, loading, refresh: load };
}