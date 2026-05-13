import React from 'react';
import { Dice5, Trophy, Users, Home } from 'lucide-react';
import { Page } from '../types';

interface NavbarProps {
  currentPage: Page;
  onPageChange: (page: Page) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentPage, onPageChange }) => {
  const navItems: { id: Page; icon: React.ReactNode; label: string }[] = [
    { id: 'gacha', icon: <Dice5 />, label: '轉蛋' },
    { id: 'adventures', icon: <Trophy />, label: '冒險' },
    { id: 'community', icon: <Users />, label: '社群' },
  ];

  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50">
      <div className="flex items-center gap-2 bg-brand-black p-2 rounded-full shadow-2xl border-2 border-white/20 backdrop-blur-xl">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onPageChange(item.id)}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-bold transition-all ${
              currentPage === item.id || (currentPage === 'result' && item.id === 'gacha')
                ? 'bg-brand-orange text-white scale-105'
                : 'text-gray-400 hover:text-white'
            }`}
          >
            {item.icon}
            <span className="hidden md:inline">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};
