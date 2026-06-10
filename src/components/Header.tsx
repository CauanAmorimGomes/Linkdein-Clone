import { Home, Users, Briefcase, MessageSquare, Bell, Search } from 'lucide-react';
import { User } from '../types';

interface HeaderProps {
  currentUser: User;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Header({ currentUser, activeTab, setActiveTab }: HeaderProps) {
  const navItems = [
    { id: 'home', icon: Home, label: 'Início' },
    { id: 'network', icon: Users, label: 'Minha rede' },
    { id: 'jobs', icon: Briefcase, label: 'Vagas' },
    { id: 'messaging', icon: MessageSquare, label: 'Mensagens' },
    { id: 'notifications', icon: Bell, label: 'Notificações' },
  ];

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-14">
          {/* Logo e Search */}
          <div className="flex items-center gap-2 flex-1 max-w-md">
            <div className="bg-[#0A66C2] text-white font-bold text-xl px-2 py-1 rounded">
              in
            </div>
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <input
                type="text"
                placeholder="Pesquisar"
                className="w-full pl-10 pr-4 py-1.5 bg-[#EEF3F8] rounded text-sm focus:outline-none focus:ring-2 focus:ring-[#0A66C2]"
              />
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex items-center gap-1">
            {navItems.map(({ id, icon: Icon, label }) => (
              <button
                key={id}
                onClick={() => setActiveTab(id)}
                className={`flex flex-col items-center px-4 py-2 text-xs hover:text-gray-900 transition-colors ${
                  activeTab === id ? 'text-gray-900 border-b-2 border-gray-900' : 'text-gray-600'
                }`}
              >
                <Icon className="w-5 h-5 mb-1" />
                <span>{label}</span>
              </button>
            ))}
            
            {/* User Menu */}
            <button className="flex flex-col items-center px-4 py-2 text-xs text-gray-600 hover:text-gray-900 transition-colors border-l border-gray-200 ml-2">
              <img
                src={currentUser.photoURL}
                alt={currentUser.name}
                className="w-6 h-6 rounded-full mb-1"
              />
              <span className="flex items-center">
                Eu
                <svg className="w-3 h-3 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </span>
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
