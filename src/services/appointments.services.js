import { db } from "../firebase";
import {
  collection,
 addDoc,
  getDocs,
  deleteDoc,
  doc,
  query,
  orderBy,
  where,
} from "firebase/firestore";


const appointmentsCol = (clinicId) => {
  return collection(db, "clinics", clinicId, "appointments");
};


const normalizeAppointment = (data) => ({
  patientId: data.patientId,
  type: data.type,
  date: data.date,
  time: data.time,
  status: data.status || "Pending",
});


export const getAppointments = async (clinicId) => {
  if (!clinicId) throw new Error("Missing clinicId");

  const q = query(
    appointmentsCol(clinicId),
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);

  return snap.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }));
};

export const getAppointmentsByDate = async (clinicId, date) => {
  if (!clinicId || !date) {
    throw new Error("Missing clinicId or date");
  }

  try {
    const q = query(
      appointmentsCol(clinicId),
      where("date", "==", date),
      orderBy("time", "asc")
    );

    const snap = await getDocs(q);

    return snap.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
  } catch (err) {
    console.warn("Composite index not created yet. Using fallback.");

    const q = query(
      appointmentsCol(clinicId),
      where("date", "==", date)
    );

    const snap = await getDocs(q);

    return snap.docs
      .map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
      .sort((a, b) => a.time.localeCompare(b.time));
  }
};


export const createAppointment = async (clinicId, data) => {
  if (!clinicId) throw new Error("Missing clinicId");

  if (!data.patientId || !data.date || !data.time) {
    throw new Error("Invalid appointment");
  }

  return await addDoc(appointmentsCol(clinicId), {
    ...normalizeAppointment(data),
    clinicId,
    createdAt: Date.now(),
  });
};


export const deleteAppointment = async (clinicId, appointmentId) => {
  if (!clinicId || !appointmentId) {
    throw new Error("Missing parameters");
  }

  return await deleteDoc(
    doc(db, "clinics", clinicId, "appointments", appointmentId)
  );
};