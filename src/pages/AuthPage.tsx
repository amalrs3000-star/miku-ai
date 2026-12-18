import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Logo } from "../components/brand/Logo.tsx";
import { Button } from "../components/ui/Button.tsx";
import { controlClass } from "../components/ui/styles.ts";

export function AuthPage({ mode }: { mode: "login" | "signup" }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const signup = mode === "signup";

  function submit(event: FormEvent) {
    event.preventDefault();
    if (!email.includes("@") || !email.includes(".")) {
      setError("Enter an email address. It is not sent anywhere.");
      return;
    }
    if (password.length < 8) {
      setError("Use at least 8 characters. The password is not stored.");
      return;
    }
    if (signup && name.trim().length < 2) {
      setError("Add a display name. It stays in this form until accounts exist.");
      return;
    }
    navigate("/app", {
      state: {
        notice: signup
          ? "No account was created. Authentication arrives in Stage 3. This is the studio preview."
          : "Sign-in is not connected yet. You are in the studio preview.",
      },
    });
  }

  return (
    <div className="mesh grid min-h-dvh bg-ink text-white lg:grid-cols-2">
      <div className="hidden flex-col justify-between border-r border-white/8 p-10 lg:flex">
        <Logo />
        <div>
          <p className="text-xs uppercase tracking-[0.18em] text-white/40">Stage 3</p>
          <h1 className="mt-3 max-w-md text-4xl font-semibold tracking-tight">
            Accounts will live on the server. This screen is the door.
          </h1>
        </div>
        <p className="max-w-sm text-sm leading-6 text-white/45">
          Passwords are checked for length in the browser and then discarded. Nothing is written to a database.
        </p>
      </div>
      <div className="flex items-center justify-center px-5 py-12">
        <form onSubmit={submit} className="w-full max-w-md rounded-[28px] border border-white/10 bg-charcoal/80 p-6 sm:p-8">
          <div className="mb-6 lg:hidden">
            <Logo />
          </div>
          <h2 className="text-2xl font-semibold tracking-tight">{signup ? "Create your studio" : "Welcome back"}</h2>
          <p className="mt-2 text-sm leading-6 text-white/55">
            {signup ? "Reserve the shape of signup. It does not open an account." : "The form is ready. The session is not."}
          </p>
          <div className="mt-6 space-y-4">
            {signup ? (
              <label className="block text-sm text-white/75">
                Display name
                <input className={`${controlClass} mt-2`} value={name} onChange={(event) => setName(event.target.value)} />
              </label>
            ) : null}
            <label className="block text-sm text-white/75">
              Email
              <input
                type="email"
                autoComplete="email"
                className={`${controlClass} mt-2`}
                value={email}
                onChange={(event) => setEmail(event.target.value)}
              />
            </label>
            <label className="block text-sm text-white/75">
              Password
              <input
                type="password"
                autoComplete={signup ? "new-password" : "current-password"}
                className={`${controlClass} mt-2`}
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
          </div>
          {error ? <p className="mt-4 text-sm text-rose-200">{error}</p> : null}
          <Button type="submit" className="mt-6 w-full">
            {signup ? "Continue to preview" : "Continue to preview"}
          </Button>
          <p className="mt-4 text-sm text-white/50">
            {signup ? (
              <>
                Already sketched an account?{" "}
                <Link to="/login" className="text-white hover:underline">
                  Sign in
                </Link>
              </>
            ) : (
              <>
                New here?{" "}
                <Link to="/signup" className="text-white hover:underline">
                  Create an account later
                </Link>
              </>
            )}
          </p>
        </form>
      </div>
    </div>
  );
}
