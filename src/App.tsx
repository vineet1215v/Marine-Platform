import React, { useState, useEffect } from 'react';
import { Landing } from './components/Landing';
import { Login } from './components/Login';
import { ResearcherDashboard } from './components/ResearcherDashboard';
import { PolicymakerDashboard } from './components/PolicymakerDashboard';
import { ConservationistDashboard } from './components/ConservationistDashboard';
import { DataExplorer } from './components/DataExplorer';
import { Analytics } from './components/Analytics';
import { Reports } from './components/Reports';
import { OtolithViewer } from './components/OtolithViewer';
import { EdnaLab } from './components/EdnaLab';
import { Settings } from './components/Settings';
import { Profile } from './components/Profile';
import { AIQuery } from './components/AIQuery';
import { ScenarioSimulator } from './components/ScenarioSimulator';
import { PolicyBrief } from './components/PolicyBrief';
import { FieldReporting } from './components/FieldReporting';
import { ConservationPlans } from './components/ConservationPlans';
import { MarineCrimeDetection } from './components/MarineCrimeDetection';
import { Toaster } from "./components/ui/sonner";

type Page = 'landing' | 'login' | 'researcher-dashboard' | 'policymaker-dashboard' | 'conservationist-dashboard' | 'admin-dashboard' | 'data-explorer' | 'otolith-viewer' | 'edna-lab' | 'analytics' | 'reports' | 'ai-query' | 'scenario-simulator' | 'policy-brief' | 'field-reporting' | 'conservation-plans' | 'marine-crime-detection' | 'settings' | 'profile';
type Language = 'en' | 'ml';

interface User {
  id: string;
  email: string;
  role: 'researcher' | 'policymaker' | 'conservationist' | 'admin';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [language, setLanguage] = useState<Language>('en');
  const [user, setUser] = useState<User | null>(null);

  // Load user from localStorage on app start
  useEffect(() => {
    const savedUser = localStorage.getItem('cmlre-user');
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        // Navigate to appropriate dashboard based on role
        setCurrentPage(`${parsedUser.role}-dashboard` as Page);
      } catch (error) {
        console.error('Error parsing saved user:', error);
        localStorage.removeItem('cmlre-user');
      }
    }
  }, []);

  const handleLogin = (userData: User) => {
    setUser(userData);
    localStorage.setItem('cmlre-user', JSON.stringify(userData));
    // Navigate to role-specific dashboard
    setCurrentPage(`${userData.role}-dashboard` as Page);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('cmlre-user');
    setCurrentPage('landing');
  };

  const handleNavigate = (page: string) => {
    setCurrentPage(page as Page);
  };

  const toggleLanguage = () => {
    setLanguage(prev => prev === 'en' ? 'ml' : 'en');
  };

  // Render appropriate component based on current page
  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'landing':
        return (
          <Landing 
            onNavigate={handleNavigate} 
            language={language}
          />
        );
      
      case 'login':
        return (
          <Login 
            onLogin={handleLogin}
            onNavigate={handleNavigate}
            language={language}
          />
        );
      
      case 'researcher-dashboard':
        if (!user || user.role !== 'researcher') {
          setCurrentPage('login');
          return null;
        }
        return (
          <ResearcherDashboard
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );
      
      case 'policymaker-dashboard':
        if (!user || user.role !== 'policymaker') {
          setCurrentPage('login');
          return null;
        }
        return (
          <PolicymakerDashboard
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );
      
      case 'conservationist-dashboard':
        if (!user || user.role !== 'conservationist') {
          setCurrentPage('login');
          return null;
        }
        return (
          <ConservationistDashboard
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'data-explorer':
        if (!user) {
          setCurrentPage('login');
          return null;
        }
        return (
          <DataExplorer
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'analytics':
        if (!user) {
          setCurrentPage('login');
          return null;
        }
        return (
          <Analytics
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'reports':
        if (!user) {
          setCurrentPage('login');
          return null;
        }
        return (
          <Reports
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'otolith-viewer':
        if (!user) {
          setCurrentPage('login');
          return null;
        }
        return (
          <OtolithViewer
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'edna-lab':
        if (!user) {
          setCurrentPage('login');
          return null;
        }
        return (
          <EdnaLab
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'settings':
        if (!user) {
          setCurrentPage('login');
          return null;
        }
        return (
          <Settings
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'profile':
        if (!user) {
          setCurrentPage('login');
          return null;
        }
        return (
          <Profile
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'ai-query':
        if (!user) {
          setCurrentPage('login');
          return null;
        }
        return (
          <AIQuery
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'scenario-simulator':
        if (!user || user.role !== 'policymaker') {
          setCurrentPage('login');
          return null;
        }
        return (
          <ScenarioSimulator
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'policy-brief':
        if (!user || user.role !== 'policymaker') {
          setCurrentPage('login');
          return null;
        }
        return (
          <PolicyBrief
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'field-reporting':
        if (!user || user.role !== 'conservationist') {
          setCurrentPage('login');
          return null;
        }
        return (
          <FieldReporting
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'conservation-plans':
        if (!user || user.role !== 'conservationist') {
          setCurrentPage('login');
          return null;
        }
        return (
          <ConservationPlans
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );

      case 'marine-crime-detection':
        if (!user) {
          setCurrentPage('login');
          return null;
        }
        return (
          <MarineCrimeDetection
            user={user}
            onNavigate={handleNavigate}
            onLogout={handleLogout}
            language={language}
          />
        );
      
      default:
        return (
          <Landing 
            onNavigate={handleNavigate} 
            language={language}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {renderCurrentPage()}
      <Toaster position="top-right" />
    </div>
  );
}