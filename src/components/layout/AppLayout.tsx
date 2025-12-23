import type { ReactNode } from 'react';
import { Header } from './Header';
import { Navigation } from './Navigation';
import type { ViewType } from '../../lib/types';

interface AppLayoutProps {
  children: ReactNode;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  onNewEntry: () => void;
}

export function AppLayout({ children, currentView, onViewChange, onNewEntry }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNewEntry={onNewEntry} />
      <Navigation currentView={currentView} onViewChange={onViewChange} />
      <main className="pb-8">
        {children}
      </main>
    </div>
  );
}

