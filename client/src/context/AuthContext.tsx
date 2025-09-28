import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

/**
 * Minimal auth + onboarding state with localStorage persistence.
 * Keys:
 *  - ci_user: { id, email }
 *  - ci_onboarding_<userId>: { checklist: {...}, complete: boolean }
 */

interface User {
  id: string;
  email: string;
}

interface OnboardingChecklist {
  orgDetails: boolean;
  irsLetter: boolean;
  boardList: boolean;
  orgBudget: boolean;
  complianceOfficer: boolean;
  grantManager: boolean;
  termsAccepted: boolean;
}

interface OnboardingState {
  checklist: OnboardingChecklist;
  complete: boolean;
}

interface AuthContextType {
  user: User | null;
  signIn: (params: { email: string }) => Promise<User>;
  signUp: (params: { email: string }) => Promise<User>;
  signOut: () => void;
  onboarding: OnboardingState;
  updateChecklist: (partial: Partial<OnboardingChecklist>) => void;
  setComplete: (complete?: boolean) => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

const LS_USER_KEY = "ci_user";

function loadUser(): User | null {
  try { return JSON.parse(localStorage.getItem(LS_USER_KEY) || 'null'); } catch { return null; }
}
function saveUser(user: User | null) {
  if (user) localStorage.setItem(LS_USER_KEY, JSON.stringify(user));
  else localStorage.removeItem(LS_USER_KEY);
}

function getOnboardingKey(userId: string): string {
  return `ci_onboarding_${userId}`;
}
function defaultChecklist(): OnboardingChecklist {
  return {
    orgDetails: false,
    irsLetter: false,
    boardList: false,
    orgBudget: false,
    complianceOfficer: false,
    grantManager: false,
    termsAccepted: false,
  };
}

function loadOnboarding(userId?: string): OnboardingState {
  if (!userId) return { checklist: defaultChecklist(), complete: false };
  try {
    const raw = localStorage.getItem(getOnboardingKey(userId));
    if (!raw) return { checklist: defaultChecklist(), complete: false };
    return JSON.parse(raw);
  } catch {
    return { checklist: defaultChecklist(), complete: false };
  }
}
function saveOnboarding(userId: string, data: OnboardingState) {
  if (!userId) return;
  localStorage.setItem(getOnboardingKey(userId), JSON.stringify(data));
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(loadUser);
  const [onboarding, setOnboarding] = useState<OnboardingState>(() => loadOnboarding(loadUser()?.id));

  // keep onboarding store per-user
  useEffect(() => {
    if (user?.id) {
      setOnboarding(loadOnboarding(user.id));
    } else {
      setOnboarding({ checklist: defaultChecklist(), complete: false });
    }
  }, [user?.id]);

  // API: sign in / up (mocked)
  const signIn = async ({ email }: { email: string }) => {
    const u = { id: email.toLowerCase(), email };
    setUser(u);
    saveUser(u);
    // ensure onboarding record exists
    const ob = loadOnboarding(u.id);
    saveOnboarding(u.id, ob);
    return u;
  };

  const signUp = async ({ email }: { email: string }) => {
    // same as sign in for this demo
    return signIn({ email });
  };

  const signOut = () => {
    setUser(null);
    saveUser(null);
  };

  const updateChecklist = (partial: Partial<OnboardingChecklist>) => {
    if (!user?.id) return;
    const next = {
      ...onboarding,
      checklist: { ...onboarding.checklist, ...partial },
    };
    // recompute completion
    const allDone = Object.values(next.checklist).every(Boolean);
    next.complete = allDone;
    setOnboarding(next);
    saveOnboarding(user.id, next);
  };

  const setComplete = (complete = true) => {
    if (!user?.id) return;
    const next = { ...onboarding, complete };
    setOnboarding(next);
    saveOnboarding(user.id, next);
  };

  const value: AuthContextType = useMemo(
    () => ({ user, signIn, signUp, signOut, onboarding, updateChecklist, setComplete }),
    [user, onboarding]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}