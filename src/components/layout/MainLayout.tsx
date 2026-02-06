
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { 
  BarChart, 
  Calendar, 
  LayoutDashboard,
  Dumbbell
} from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';

export const MainLayout: React.FC = () => {
  const navItems = [
    { to: '/', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
    { to: '/workouts', icon: <Dumbbell size={18} />, label: 'Workouts' },
    { to: '/progress', icon: <BarChart size={18} />, label: 'Progress' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-background border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 flex items-center justify-between h-16">
          <div className="flex items-center">
            <h1 className="font-bold text-xl flex items-center">
              <Dumbbell className="mr-2 h-6 w-6 text-fitness-blue" />
              <span className="bg-gradient-to-r from-fitness-blue-light to-fitness-blue-dark bg-clip-text text-transparent">
                FitTrack
              </span>
            </h1>
          </div>
          <div className="flex items-center space-x-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      {/* Mobile Navigation (Bottom) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t z-30">
        <nav className="flex justify-around p-2">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `flex flex-col items-center p-2 rounded-md ${
                  isActive ? 'text-fitness-blue font-medium' : 'text-muted-foreground'
                }`
              }
            >
              {item.icon}
              <span className="text-xs mt-1">{item.label}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Desktop Navigation (Top) */}
      <div className="hidden md:flex bg-background border-b">
        <div className="container mx-auto px-4">
          <nav className="flex">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `flex items-center px-4 py-2 border-b-2 ${
                    isActive
                      ? 'border-fitness-blue text-fitness-blue font-medium'
                      : 'border-transparent text-muted-foreground hover:text-foreground'
                  }`
                }
              >
                {item.icon}
                <span className="ml-2">{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 pb-20 md:pb-8">
        <Outlet />
      </main>
    </div>
  );
};
