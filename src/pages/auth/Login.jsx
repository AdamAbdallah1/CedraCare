import { useState } from "react";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetOpen, setResetOpen] = useState(false);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/");
    } catch {
      setMsg("Invalid credentials");
    }
  };

  const resetPassword = async () => {
    try {
      await sendPasswordResetEmail(auth, email);
      setMsg("Reset link sent to email");
      setResetOpen(false);
    } catch {
      setMsg("Enter valid email");
    }
  };

  return (
    <div className="h-screen flex bg-zinc-950 overflow-hidden relative">

      <div className="absolute pointer-events-none inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(139,92,246,0.25),transparent_40%),radial-gradient(circle_at_80%_60%,rgba(59,130,246,0.15),transparent_40%),radial-gradient(circle_at_50%_100%,rgba(236,72,153,0.12),transparent_40%)]" />

      <div className="hidden md:flex w-1/2 items-center justify-center p-12">
        <div className="space-y-4">
          <h1 className="text-5xl text-white font-semibold tracking-tight">
            Cedars Care
          </h1>
          <p className="text-zinc-400 text-lg max-w-sm">
            Modern clinic operating system for doctors in Lebanon and beyond.
          </p>

          <div className="flex gap-2 text-xs text-zinc-500">
            <span>Appointments</span>
            <span>•</span>
            <span>Patients</span>
            <span>•</span>
            <span>Analytics</span>
          </div>
        </div>
      </div>

      <div className="w-full md:w-1/2 flex items-center justify-center p-6">

        <div className="w-full max-w-md">

          <div className="mb-8">
            <h2 className="text-2xl text-white font-semibold">Welcome back</h2>
            <p className="text-sm text-zinc-400">
              Sign in to your dashboard
            </p>
          </div>

          <div className="space-y-4">

            <input
              className="w-full bg-zinc-900/60 border text-white border-zinc-800 px-4 py-3 rounded-xl text-sm outline-none focus:border-violet-500 transition"
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <input
              type="password"
              className="w-full text-white bg-zinc-900/60 border border-zinc-800 px-4 py-3 rounded-xl text-sm outline-none focus:border-violet-500 transition"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button
              onClick={login}
              className="w-full bg-white text-black font-medium py-3 rounded-xl hover:opacity-90 transition"
            >
              Sign in
            </button>

          </div>

          <div className="flex justify-between mt-5 text-xs text-zinc-400">

            <button
              onClick={() => setResetOpen(true)}
              className="hover:text-white"
            >
              Forgot password
            </button>

            <a href="/register" className="hover:text-white">
              Create account
            </a>

          </div>

          {msg && (
            <p className="text-xs text-zinc-400 mt-4">{msg}</p>
          )}

        </div>

      </div>

      {resetOpen && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70">

          <div className="w-[360px] bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">

            <h3 className="text-lg font-medium">Reset password</h3>

            <input
              className="w-full bg-zinc-950 border border-zinc-800 px-3 py-2 rounded-lg text-sm"
              placeholder="Enter your email"
              onChange={(e) => setEmail(e.target.value)}
            />

            <div className="flex gap-2">

              <button
                onClick={resetPassword}
                className="flex-1 bg-white text-black py-2 rounded-lg text-sm font-medium"
              >
                Send link
              </button>

              <button
                onClick={() => setResetOpen(false)}
                className="px-3 text-sm text-zinc-400"
              >
                Cancel
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}