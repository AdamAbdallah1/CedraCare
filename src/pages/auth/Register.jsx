import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebase";
import { useNavigate } from "react-router-dom";
import { doc, setDoc } from "firebase/firestore";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const register = async () => {
    if (!email || !password) {
      setMsg("Fill all fields");
      return;
    }

    try {
      setLoading(true);
      setMsg("");

      // 1. Create user
      const userCred = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      const uid = userCred.user.uid;

      // 2. SaaS USER DOCUMENT (owner = clinic owner)
      await setDoc(doc(db, "users", uid), {
        uid,
        email,
        role: "owner",
        clinicId: uid, // each user = their own clinic (MVP SaaS model)
        createdAt: Date.now(),
      });

      // 3. Optional: create clinic doc (future expansion)
      await setDoc(doc(db, "clinics", uid), {
        ownerId: uid,
        name: "My Clinic",
        createdAt: Date.now(),
      });

      // 4. Go to dashboard
      navigate("/", { replace: true });

    } catch (err) {
      console.log(err);
      setMsg(err.message);
    } finally {
      setLoading(false);
    }
  };

  function handleLoginBtn() {
    navigate("/login");
  }

  return (
    <div className="h-screen flex bg-zinc-950 relative overflow-hidden">

      <div className="absolute pointer-events-none inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.25),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(59,130,246,0.15),transparent_40%)]" />

      <div className="hidden md:flex w-1/2 items-center justify-center p-12">
        <div className="space-y-4">
          <h1 className="text-5xl text-white font-semibold">
            Start building
          </h1>
          <p className="text-zinc-400 max-w-sm">
            Join Cedars Care and manage clinics like a modern SaaS platform.
          </p>
        </div>
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center p-6">

        <div className="w-full max-w-md">

          <div className="mb-8">
            <h2 className="text-2xl text-white font-semibold">
              Create account
            </h2>
            <p className="text-sm text-zinc-400">
              Start your clinic system
            </p>
          </div>

          <div className="space-y-4">

            <input
              className="w-full text-white bg-zinc-900/60 border border-zinc-800 px-4 py-3 rounded-xl"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="w-full text-white bg-zinc-900/60 border border-zinc-800 px-4 py-3 rounded-xl"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={register}
              disabled={loading}
              className="w-full bg-white text-black font-medium py-3 rounded-xl disabled:opacity-50"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
            <button className="text-white" onClick={handleLoginBtn}>Login</button>
          </div>

          {msg && (
            <p className="text-xs text-red-400 mt-3">{msg}</p>
          )}

        </div>
      </div>
    </div>
  );
}