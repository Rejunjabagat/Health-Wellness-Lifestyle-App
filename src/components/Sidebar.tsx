import { useState } from 'react';
import { 
  Home, 
  Dumbbell, 
  UtensilsCrossed, 
  Smile, 
  Calculator, 
  TrendingUp, 
  Lightbulb,
  User,
  Users,
  BarChart3,
  LogOut
} from 'lucide-react';

interface SidebarProps {
  currentView: string;
  onNavigate: (view: string) => void;
  onLogout: () => void;
  isAdmin: boolean;
}

export function Sidebar({ currentView, onNavigate, onLogout, isAdmin }: SidebarProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  const userMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'workouts', label: 'Workouts', icon: Dumbbell },
    { id: 'meals', label: 'Meals', icon: UtensilsCrossed },
    { id: 'mood', label: 'Mood Tracker', icon: Smile },
    { id: 'bmi', label: 'BMI Calculator', icon: Calculator },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'tips', label: 'Health Tips', icon: Lightbulb },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  const adminMenuItems = [
    { id: 'admin-dashboard', label: 'Admin Dashboard', icon: BarChart3 },
    { id: 'admin-users', label: 'Manage Users', icon: Users },
    { id: 'admin-tips', label: 'Manage Tips', icon: Lightbulb },
  ];

  const menuItems = isAdmin ? [...userMenuItems, ...adminMenuItems] : userMenuItems;

  return (
    <div
      className="fixed left-0 top-0 h-full bg-gradient-to-b from-blue-600 to-blue-800 text-white transition-all duration-300 ease-in-out z-50 shadow-xl"
      style={{ width: isExpanded ? '240px' : '64px' }}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="p-4 border-b border-blue-500">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-blue-600" />
            </div>
            {isExpanded && (
              <span className="whitespace-nowrap overflow-hidden">
                Health & Wellness
              </span>
            )}
          </div>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 py-4 overflow-y-auto">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 transition-colors ${
                  isActive 
                    ? 'bg-blue-700 border-l-4 border-white' 
                    : 'hover:bg-blue-700/50'
                }`}
              >
                <Icon className="w-5 h-5 flex-shrink-0" />
                {isExpanded && (
                  <span className="whitespace-nowrap overflow-hidden">
                    {item.label}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-blue-500">
          <button
            onClick={onLogout}
            className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-600 transition-colors rounded"
          >
            <LogOut className="w-5 h-5 flex-shrink-0" />
            {isExpanded && <span className="whitespace-nowrap">Logout</span>}
          </button>
        </div>
      </div>
    </div>
  );
}
