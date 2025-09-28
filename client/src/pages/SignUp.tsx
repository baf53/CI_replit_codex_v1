import { FormEvent, useState } from "react";
import { Link, useNavigate } from "react-router-dom";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [org, setOrg] = useState("");
  const [error, setError] = useState<string | null>(null);

  const navigate = useNavigate();

  async function handleSignUp(e: FormEvent) {
    e.preventDefault();
    setError(null);

    try {
      // Store user data directly in localStorage
      const user = { id: email.toLowerCase(), email, organization: org };
      localStorage.setItem("ci_user", JSON.stringify(user));
      
      // Initialize onboarding state for new user
      const onboardingKey = `ci_onboarding_${user.id}`;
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
      
      // Navigate to onboarding start for new users
      navigate("/onboarding/organization", { replace: true });
    } catch (err: any) {
      setError(err.message || "Unable to create account");
    }
  }

  return (
    <div className="mx-auto max-w-md p-6">
      <h1 className="text-2xl font-bold text-gray-900">Create your account</h1>
      <p className="mt-2 text-gray-600">Join the community development platform</p>
      
      <form onSubmit={handleSignUp} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Organization name
          </label>
          <input
            type="text"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder="Your organization name"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            data-testid="input-organization"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Work email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@organization.org"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            data-testid="input-email"
            required
          />
        </div>
        
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Create a secure password"
            className="w-full rounded-md border border-gray-300 px-3 py-2 focus:border-teal-500 focus:outline-none focus:ring-1 focus:ring-teal-500"
            data-testid="input-password"
            required
          />
        </div>
        
        {error && (
          <p className="text-sm text-red-600" data-testid="text-error">
            {error}
          </p>
        )}
        
        <button
          type="submit"
          className="w-full rounded-md bg-teal-600 px-4 py-2 font-medium text-white hover:bg-teal-700 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-offset-2 transition-colors"
          data-testid="button-signup"
        >
          Create account
        </button>
      </form>
      
      <div className="mt-6 text-center text-sm text-gray-600">
        Already have an account?{" "}
        <Link 
          to="/signin" 
          className="font-medium text-teal-600 hover:text-teal-500"
          data-testid="link-signin"
        >
          Sign in
        </Link>
      </div>
    </div>
  );
}