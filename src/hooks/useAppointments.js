import { useEffect, useRef, useState } from "react";
import {
  getAppointments,
  createAppointment,
  deleteAppointment,
} from "../services/appointments.services";
import { useAuth } from "../context/AuthContext";

export function useAppointments(selectedDate) {
  const { clinicId } = useAuth();

  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const abortRef = useRef(0);

  const load = async () => {
    if (!clinicId) return;

    const requestId = ++abortRef.current;

    setLoading(true);

    try {
      const data = await getAppointments(clinicId);

      // ignore stale responses
      if (requestId !== abortRef.current) return;

      const filtered = selectedDate
        ? data.filter((a) => a.date === selectedDate)
        : data;

      setAppointments(filtered);
    } finally {
      if (requestId === abortRef.current) {
        setLoading(false);
      }
    }
  };

  useEffect(() => {
    load();
  }, [clinicId, selectedDate]);

  const add = async (data) => {
    if (!clinicId) return;

    await createAppointment(clinicId, data);
    await load();
  };

  const remove = async (id) => {
    if (!clinicId) return;

    await deleteAppointment(clinicId, id);
    await load();
  };

  return {
    appointments,
    loading,
    add,
    remove,
    reload: load,
  };
}