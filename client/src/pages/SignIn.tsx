import { FormEvent, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();
  const location = useLocation() as any;

  async function authenticate(e: FormEvent) {
    e.preventDefault();
    setError(null);

    try {
      // For now, use a simple approach to test if routing works
      // Store user data directly in localStorage (temporary solution)
      const user = { id: email.toLowerCase(), email };
      localStorage.setItem("ci_user", JSON.stringify(user));
      
      const to = location.state?.from?.pathname || "/app";
      navigate(to, { replace: true });
    } catch (err: any) {
      setError(err.message || "Unable to sign in");
    }
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold">Sign in</h1>
      <form onSubmit={authenticate} className="mt-6 space-y-4">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          className="w-full rounded border px-3 py-2"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full rounded border px-3 py-2"
          required
        />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button
          type="submit"
          className="w-full rounded bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700"
        >
          Continue
        </button>
      </form>
    </div>
  );
}