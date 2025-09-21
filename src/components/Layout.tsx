import React, { useState } from 'react';
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import {
  Menu,
  Home,
  Database,
  BarChart3,
  FileText,
  Settings,
  User,
  LogOut,
  Languages,
  Bell,
  Search,
  Sparkles,
  Shield,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useTranslation } from '../utils/translations';

interface LayoutProps {
  children: React.ReactNode;
  user: any;
  currentPage: string;
  onNavigate: (page: string) => void;
  onLogout: () => void;
  language: 'en' | 'ml';
}

export function Layout({ children, user, currentPage, onNavigate, onLogout, language }: LayoutProps) {
  const t = useTranslation(language);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [desktopSidebarHidden, setDesktopSidebarHidden] = useState(false);

  const getNavigationItems = () => {
    const commonItems = [
      { id: `${user?.role}-dashboard`, label: t('dashboard'), icon: Home },
      { id: 'ai-query', label: 'AI Assistant', icon: Sparkles },
      { id: 'marine-crime-detection', label: 'Marine Crime Detection', icon: Shield },
      { id: 'data-explorer', label: t('data_explorer'), icon: Database },
      { id: 'analytics', label: t('analytics'), icon: BarChart3 },
      { id: 'reports', label: t('reports'), icon: FileText }
    ];

    const roleSpecificItems = {
      researcher: [
        { id: 'otolith-viewer', label: t('otolith_viewer'), icon: BarChart3 },
        { id: 'edna-lab', label: t('edna_lab'), icon: Database }
      ],
      policymaker: [
        { id: 'scenario-simulator', label: 'Scenario Simulator', icon: Settings },
        { id: 'policy-brief', label: 'Policy Brief', icon: FileText }
      ],
      conservationist: [
        { id: 'field-reporting', label: 'Field Reporting', icon: FileText },
        { id: 'conservation-plans', label: 'Conservation Plans', icon: Database }
      ],
      admin: [
        { id: 'user-management', label: t('user_management'), icon: User },
        { id: 'system-monitoring', label: 'System Monitoring', icon: BarChart3 }
      ]
    };

    return [
      ...commonItems,
      ...(roleSpecificItems[user?.role as keyof typeof roleSpecificItems] || [])
    ];
  };

  const navigationItems = getNavigationItems();

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      <div className="p-6 border-b">
        <div className="flex items-center space-x-3">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1739460677746-7aec1b70a3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnb3Zlcm5tZW50JTIwZW1ibGVtfGVufDF8fHx8MTc1ODM3NDU0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="CMLRE Logo"
            className="h-8 w-8 rounded-full"
          />
          <div>
            <h3 className="font-semibold text-[#003366]">{t('cmlre')}</h3>
            <p className="text-xs text-gray-500">{t('marine_data_backbone')}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {navigationItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentPage === item.id;

          return (
            <Button
              key={item.id}
              variant={isActive ? "default" : "ghost"}
              className={`w-full justify-start ${
                isActive
                  ? 'bg-[#003366] text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
              onClick={() => {
                onNavigate(item.id);
                setSidebarOpen(false);
              }}
            >
              <IconComponent className="h-4 w-4 mr-3" />
              {item.label}
            </Button>
          );
        })}
      </nav>

      <div className="p-4 border-t">
        <div className="space-y-2">
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-600"
            onClick={() => onNavigate('settings')}
          >
            <Settings className="h-4 w-4 mr-3" />
            {t('settings')}
          </Button>
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-600"
            onClick={() => onNavigate('profile')}
          >
            <User className="h-4 w-4 mr-3" />
            {t('profile')}
          </Button>
          <Separator className="my-2" />
          <Button
            variant="ghost"
            className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
            onClick={onLogout}
          >
            <LogOut className="h-4 w-4 mr-3" />
            {t('logout')}
          </Button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-[#003366] text-white shadow-lg sticky top-0 z-50">
        <div className="flex items-center justify-between h-16 px-4 lg:px-6">
          <div className="flex items-center space-x-4">
            {/* Mobile Sidebar Toggle */}
            <Sheet open={sidebarOpen} onOpenChange={setSidebarOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden text-white">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="left" className="p-0 w-80">
                <SidebarContent />
              </SheetContent>
            </Sheet>

            {/* Desktop Sidebar Toggle - Show/Hide */}
            <Button
              variant="ghost"
              size="sm"
              className="hidden lg:flex text-white hover:bg-blue-700"
              onClick={() => setDesktopSidebarHidden(!desktopSidebarHidden)}
              title={desktopSidebarHidden ? "Show Sidebar" : "Hide Sidebar"}
            >
              {desktopSidebarHidden ? (
                <ChevronRight className="h-5 w-5" />
              ) : (
                <ChevronLeft className="h-5 w-5" />
              )}
            </Button>

            <div className="hidden lg:flex items-center space-x-3">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1739460677746-7aec1b70a3f6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBnb3Zlcm5tZW50JTIwZW1ibGVtfGVufDF8fHx8MTc1ODM3NDU0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="CMLRE Logo"
                className="h-8 w-8 rounded-full"
              />
              <div>
                <h1 className="text-lg font-semibold">{t('cmlre')}</h1>
                <p className="text-xs text-blue-100">{t('marine_data_backbone')}</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2">
              <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                {user?.role || 'User'}
              </Badge>
              <span className="text-sm">{user?.email}</span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-700"
            >
              <Bell className="h-4 w-4" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-700"
            >
              <Languages className="h-4 w-4 mr-2" />
              {language === 'en' ? 'EN' : 'ML'}
            </Button>

            {/* Logout button - now visible on all screen sizes */}
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-blue-700"
              onClick={onLogout}
            >
              <LogOut className="h-4 w-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Desktop Sidebar - Completely Hidden/Shown */}
        {!desktopSidebarHidden && (
          <aside className="hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 lg:pt-16 bg-white border-r">
            <SidebarContent />
          </aside>
        )}

        {/* Main Content */}
        <main className={`flex-1 transition-all duration-300 ${
          desktopSidebarHidden ? 'lg:pl-0' : 'lg:pl-64'
        }`}>
          {children}
        </main>
      </div>

      {/* Footer */}
      <footer className={`bg-gray-50 border-t mt-auto transition-all duration-300 ${
        desktopSidebarHidden ? 'lg:ml-0' : 'lg:ml-64'
      }`}>
        <div className="px-4 py-4 lg:px-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-600">
            <p>© 2025 CMLRE, Ministry of Earth Sciences, Government of India</p>
            <p className="mt-2 md:mt-0">{t('powered_by')}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
