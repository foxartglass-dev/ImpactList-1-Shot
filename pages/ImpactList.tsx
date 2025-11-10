
import React, { useState } from 'react';
import { usePlan } from '../hooks/usePlan';
import ContentIngestion from '../components/ContentIngestion';
import KanbanBoard from '../components/KanbanBoard';
import CoachPanel from '../components/CoachPanel';
import { ImpactItem } from '../types';
import Icon from '../components/ui/Icon';

const ImpactList: React.FC = () => {
  const { activePlan } = usePlan();
  const [selectedItem, setSelectedItem] = useState<ImpactItem | null>(null);

  const handleSelectItem = (item: ImpactItem) => {
    setSelectedItem(item);
  };

  const handleCloseCoach = () => {
    setSelectedItem(null);
  };

  if (!activePlan) {
    return (
      <div className="flex items-center justify-center h-full text-slate-500">
        <div className="text-center">
            <Icon name="list-x" size={48} className="mx-auto mb-4"/>
            <h2 className="text-2xl font-semibold">No Plan Selected</h2>
            <p>Create or select a plan from the header to get started.</p>
        </div>
      </div>
    );
  }

  const hasItems = activePlan.items.length > 0;

  return (
    <div className="p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold mb-1">{activePlan.meta.name}</h1>
        <p className="text-slate-500 mb-6">Transform your goals into actionable steps.</p>

        {!hasItems && (
            <div className="max-w-2xl mx-auto">
                 <ContentIngestion />
            </div>
        )}
        
        {hasItems && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-3">
                     <KanbanBoard onSelectItem={handleSelectItem} />
                </div>
            </div>
        )}
      </div>

      <CoachPanel item={selectedItem} onClose={handleCloseCoach} />
    </div>
  );
};

export default ImpactList;
