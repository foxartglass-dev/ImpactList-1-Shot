
import React from 'react';
import { Plan } from '../types';
import Card from './ui/Card';

interface KnowledgePickerProps {
  allPlans: Plan[];
  basePlanId: string;
  selectedPlanIds: string[];
  onChange: (selectedIds: string[]) => void;
}

const KnowledgePicker: React.FC<KnowledgePickerProps> = ({
  allPlans,
  basePlanId,
  selectedPlanIds,
  onChange,
}) => {
  const handleToggle = (planId: string) => {
    if (planId === basePlanId) return; // Base plan is always included
    const newSelection = selectedPlanIds.includes(planId)
      ? selectedPlanIds.filter((id) => id !== planId)
      : [...selectedPlanIds, planId];
    onChange(newSelection);
  };

  return (
    <Card className="p-4">
      <h3 className="font-semibold mb-2">Knowledge Sources</h3>
      <p className="text-sm text-slate-500 mb-4">Select other plans to include as context for the AI Coach.</p>
      <div className="space-y-2 max-h-48 overflow-y-auto">
        {allPlans.map((plan) => (
          <div key={plan.id} className="flex items-center">
            <input
              type="checkbox"
              id={`plan-${plan.id}`}
              checked={selectedPlanIds.includes(plan.id)}
              onChange={() => handleToggle(plan.id)}
              disabled={plan.id === basePlanId}
              className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
            />
            <label
              htmlFor={`plan-${plan.id}`}
              className={`ml-2 text-sm ${plan.id === basePlanId ? 'font-bold text-slate-700' : 'text-slate-600'}`}
            >
              {plan.meta.name} {plan.id === basePlanId && '(This Plan)'}
            </label>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default KnowledgePicker;
