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
      // Store user data directly in localStorage
      const user = { id: email.toLowerCase(), email };
      localStorage.setItem("ci_user", JSON.stringify(user));
      
      // Initialize onboarding stub if this is a first-time user
      const onboardingKey = `ci_onboarding_${user.id}`;
      const existingOnboarding = localStorage.getItem(onboardingKey);
      
      if (!existingOnboarding) {
        const defaultOnboarding = {
          complete: false,
          checklist: {
            orgDetails: false,
            irsLetter: false,
            boardList: false,
            orgBudget: false,
            complianceOfficer: false,
            grantManager: false,
            termsAccepted: false,
          }
        };
        localStorage.setItem(onboardingKey, JSON.stringify(defaultOnboarding));
      }
      
      // Check onboarding completion for explicit navigation
      const onboardingStr = localStorage.getItem(onboardingKey);
      const onboarding = onboardingStr ? JSON.parse(onboardingStr) : { complete: false };
      
      // Honor return-to path if present, otherwise route based on onboarding status
      if (location.state?.from?.pathname) {
        navigate(location.state.from.pathname, { replace: true });
      } else if (onboarding.complete) {
        navigate("/app/dashboard", { replace: true });
      } else {
        navigate("/onboarding/organization", { replace: true });
      }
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
          data-testid="input-email"
          required
        />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Password"
          className="w-full rounded border px-3 py-2"
          data-testid="input-password"
          required
        />
        {error && <p className="text-sm text-red-600" data-testid="text-error">{error}</p>}
        <button
          type="submit"
          className="w-full rounded bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700"
          data-testid="button-signin"
        >
          Continue
        </button>
      </form>
    </div>
  );
}