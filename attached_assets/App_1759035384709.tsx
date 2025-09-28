import React, { useState, useEffect } from 'react';
import { WelcomePage } from './components/WelcomePage';
import { LoginPage } from './components/LoginPage';
import { OnboardingFlow } from './components/OnboardingFlow';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { CommunityVisionPlan } from './components/CommunityVisionPlan';
import { MapView } from './components/MapView';
import { KanbanBoard } from './components/KanbanBoard';
import { GanttChart } from './components/GanttChart';
import { Projects } from './components/Projects';
import { Grants } from './components/Grants';
import { Funding } from './components/Funding';
import { ConsultantDirectory } from './components/ConsultantDirectory';
import { PartnershipDirectory } from './components/PartnershipDirectory';
import { CDFIDirectory } from './components/CDFIDirectory';
import { LearningTraining } from './components/LearningTraining';
import { Marketing } from './components/Marketing';
import { Integrations } from './components/Integrations';
import { CRM } from './components/CRM';
import { Reporting } from './components/Reporting';
import { Settings } from './components/Settings';

interface UserProfile {
  hasCompletedOnboarding: boolean;
  organizationName: string;
  projectCount: number;
  grantReadyStatus: boolean;
}

interface SelectedProject {
  projectId: string;
  timelineType: 'cdbg-rehab' | 'home-construction' | 'home-dpa';
}

type AppState = 'welcome' | 'login' | 'onboarding' | 'dashboard';

export default function App() {
  const [appState, setAppState] = useState<AppState>('welcome'); // Start with welcome page
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedProject, setSelectedProject] = useState<SelectedProject | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    hasCompletedOnboarding: false,
    organizationName: '',
    projectCount: 0,
    grantReadyStatus: false
  });

  useEffect(() => {
    // Ensure demo mode is enabled for this application
    if (localStorage.getItem('collective-impact-demo-mode') === null) {
      localStorage.setItem('collective-impact-demo-mode', 'true');
    }
    
    // Check if user has completed the full demo flow
    const welcomeStatus = localStorage.getItem('collective-impact-welcome');
    const loginStatus = localStorage.getItem('collective-impact-login');
    const onboardingStatus = localStorage.getItem('collective-impact-onboarding');
    
    if (welcomeStatus && loginStatus && onboardingStatus) {
      // User has completed the full flow
      setUserProfile(prev => ({ ...prev, hasCompletedOnboarding: true }));
      setAppState('dashboard');
    } else if (welcomeStatus && loginStatus && !onboardingStatus) {
      // User has started but not completed onboarding
      setAppState('onboarding');
    } else if (welcomeStatus && !loginStatus) {
      // User has seen welcome but not logged in
      setAppState('login');
    } else {
      // Default to welcome page for new users
      setAppState('welcome');
    }
  }, []);

  const handleStartDemo = () => {
    localStorage.setItem('collective-impact-welcome', 'completed');
    setAppState('login');
  };

  const handleWelcomeSkip = () => {
    // Skip all intro screens and go directly to dashboard
    localStorage.setItem('collective-impact-welcome', 'skipped');
    localStorage.setItem('collective-impact-login', 'skipped');
    localStorage.setItem('collective-impact-onboarding', 'skipped');
    setUserProfile(prev => ({ ...prev, hasCompletedOnboarding: true }));
    setAppState('dashboard');
  };

  const handleLogin = () => {
    localStorage.setItem('collective-impact-login', 'completed');
    setAppState('onboarding');
  };

  const handleLoginSkip = () => {
    localStorage.setItem('collective-impact-login', 'skipped');
    setAppState('onboarding');
  };

  const handleOnboardingComplete = (projectData: any) => {
    setUserProfile({
      hasCompletedOnboarding: true,
      organizationName: projectData.organizationName,
      projectCount: 1,
      grantReadyStatus: false
    });
    localStorage.setItem('collective-impact-onboarding', 'completed');
    setAppState('dashboard');
    
    // Redirect to map view for area selection
    setActiveView('map');
  };

  const handleOnboardingSkip = () => {
    setUserProfile(prev => ({ ...prev, hasCompletedOnboarding: true }));
    localStorage.setItem('collective-impact-onboarding', 'skipped');
    setAppState('dashboard');
  };

  const handleSignOut = () => {
    // Clear all localStorage data
    localStorage.removeItem('collective-impact-welcome');
    localStorage.removeItem('collective-impact-login');
    localStorage.removeItem('collective-impact-onboarding');
    
    // Reset state
    setUserProfile({
      hasCompletedOnboarding: false,
      organizationName: '',
      projectCount: 0,
      grantReadyStatus: false
    });
    setActiveView('dashboard');
    setSelectedProject(null);
    
    // Return to welcome page to start the flow over
    setAppState('welcome');
  };

  const handleProjectNavigation = (projectId: string, timelineType: string) => {
    setSelectedProject({
      projectId,
      timelineType: timelineType as 'cdbg-rehab' | 'home-construction' | 'home-dpa'
    });
    setActiveView('projects');
  };

  const handleViewChange = (view: string) => {
    // Prevent navigation to locked views if onboarding isn't complete
    const lockedViews = ['dashboard', 'map'];
    if (!userProfile.hasCompletedOnboarding && lockedViews.includes(view)) {
      return; // Don't change view if trying to access locked content
    }
    
    // Clear selected project when manually navigating away from projects
    if (view !== 'projects') {
      setSelectedProject(null);
    }
    setActiveView(view);
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'vision':
        return <CommunityVisionPlan />;
      case 'map':
        return <MapView onNavigateToProject={handleProjectNavigation} />;
      case 'projects':
        return <Projects selectedProject={selectedProject} onClearProject={() => setSelectedProject(null)} />;
      case 'kanban':
        return <KanbanBoard />;
      case 'gantt':
        return <GanttChart selectedProject={selectedProject} />;
      case 'grants':
        return <Grants />;
      case 'funding':
        return <Funding />;
      case 'consultants':
        return <ConsultantDirectory />;
      case 'partners':
        return <PartnershipDirectory />;
      case 'cdfi':
        return <CDFIDirectory />;
      case 'learning':
        return <LearningTraining />;
      case 'marketing':
        return <Marketing />;
      case 'integrations':
        return <Integrations />;
      case 'crm':
        return <CRM />;
      case 'reporting':
        return <Reporting />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  // Show welcome page as entry point
  if (appState === 'welcome') {
    return (
      <WelcomePage onStartDemo={handleStartDemo} onSkip={handleWelcomeSkip} />
    );
  }

  // Show login page with Westside Community Center branding
  if (appState === 'login') {
    return (
      <LoginPage
        onLogin={handleLogin}
        onSkip={handleLoginSkip}
      />
    );
  }

  // Show onboarding flow after login
  if (appState === 'onboarding') {
    return (
      <OnboardingFlow
        onComplete={handleOnboardingComplete}
        onSkip={handleOnboardingSkip}
      />
    );
  }

  // Show main application - Only wrap with AuthWrapper when in dashboard
  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar 
        activeView={activeView} 
        onViewChange={handleViewChange}
        onSignOut={handleSignOut}
        hasCompletedOnboarding={userProfile.hasCompletedOnboarding}
      />
      <div className="flex-1 flex flex-col overflow-hidden">
        {renderActiveView()}
      </div>
    </div>
  );
}