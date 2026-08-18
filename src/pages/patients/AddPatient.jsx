import { useState } from "react";
import { db } from "../../firebase";
import { addDoc, collection } from "firebase/firestore";
import { useAuth } from "../../context/AuthContext";

export default function AddPatient() {
  const { user } = useAuth();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [notes, setNotes] = useState("");

  const addPatient = async () => {
    if (!name || !user) return;

    await addDoc(collection(db, "users", user.uid, "patients"), {
      name,
      phone,
      age,
      notes,
      doctorId: user.uid,
      createdAt: Date.now(),
    });

    setName("");
    setPhone("");
    setAge("");
    setNotes("");
  };

  return (
    <div className="space-y-4 max-w-xl">

      <h1 className="text-xl font-semibold text-white">Add Patient</h1>

      <input className="w-full bg-zinc-900 text-white p-3 rounded-lg"
        placeholder="Patient name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input className="w-full bg-zinc-900 text-white p-3 rounded-lg"
        placeholder="Phone"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
      />

      <input className="w-full bg-zinc-900 text-white p-3 rounded-lg"
        placeholder="Age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <textarea className="w-full bg-zinc-900 text-white p-3 rounded-lg"
        placeholder="Notes"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
      />

      <button
        onClick={addPatient}
        className="bg-white text-black px-4 py-2 rounded-lg"
      >
        Add Patient
      </button>

    </div>
  );
}