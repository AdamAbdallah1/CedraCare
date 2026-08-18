import { db } from "../firebase";
import {
  collection,
  addDoc,
  getDocs,
  getDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";

import { getClinicId } from "../lib/getClinicId";

const col = async () => {
  const clinicId = await getClinicId();

  return collection(db, "clinics", clinicId, "patients");
};


export const getPatients = async () => {
  const ref = await col();

  const q = query(
    ref,
    orderBy("createdAt", "desc")
  );

  const snap = await getDocs(q);

  return snap.docs.map((d) => ({
    id: d.id,
    ...d.data(),
  }));
};

export const getPatientById = async (patientId) => {
  const clinicId = await getClinicId();

  const ref = doc(
    db,
    "clinics",
    clinicId,
    "patients",
    patientId
  );

  const snap = await getDoc(ref);

  if (!snap.exists()) {
    return null;
  }

  return {
    id: snap.id,
    ...snap.data(),
  };
};

export const createPatient = async (data) => {
  const clinicId = await getClinicId();

  return await addDoc(
    collection(db, "clinics", clinicId, "patients"),
    {
      ...data,
      clinicId,
      createdAt: Date.now(),
    }
  );
};


export const deletePatient = async (id) => {
  const clinicId = await getClinicId();

  return await deleteDoc(
    doc(
      db,
      "clinics",
      clinicId,
      "patients",
      id
    )
  );
};