import type { ReactNode } from 'react';
import { Header } from './Header';
import { Navigation } from './Navigation';
import type { ViewType } from '../../lib/types';

interface AppLayoutProps {
  children: ReactNode;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  onNewEntry: () => void;
  onManageJourneys: () => void;
  onOpenAI: () => void;
}

export function AppLayout({ children, currentView, onViewChange, onNewEntry, onManageJourneys, onOpenAI }: AppLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header onNewEntry={onNewEntry} onManageJourneys={onManageJourneys} onOpenAI={onOpenAI} />
      <Navigation currentView={currentView} onViewChange={onViewChange} />
      <main className="pb-8">
        {children}
      </main>
    </div>
  );
}

