
import React from 'react';
// FIX: Removed unused imports that were causing errors as they are not exported from '../types'.
// The correct source for these constants is '../constants', but they are not used in this component.
import { ImpactItem } from '../types';
import { usePlan } from '../hooks/usePlan';
import Card from './ui/Card';
import Icon from './ui/Icon';
import Select from './ui/Select';
import Tooltip from './ui/Tooltip';

interface ItemCardProps {
  item: ImpactItem;
  onSelect: () => void;
}

const ItemCard: React.FC<ItemCardProps> = ({ item, onSelect }) => {
  const { updateItem } = usePlan();

  const handleFieldChange = (field: keyof ImpactItem, value: any) => {
    updateItem(item.id, { [field]: value });
  };

  const getEffortColor = (effort: string) => {
    if (effort === 'L') return 'bg-green-100 text-green-800';
    if (effort === 'M') return 'bg-yellow-100 text-yellow-800';
    if (effort === 'H') return 'bg-red-100 text-red-800';
    return 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className="p-3 mb-3 cursor-grab active:cursor-grabbing">
      <div className="flex justify-between items-start">
        <p className="font-semibold text-sm pr-2">{item.title}</p>
        <button onClick={onSelect} className="text-primary hover:underline text-xs flex items-center shrink-0">
          <Icon name="sparkles" size={14} className="mr-1" />
          Coach
        </button>
      </div>
      <p className="text-xs text-slate-500 my-2">{item.why}</p>
      
      <div className="flex items-center justify-between text-xs mt-3">
        <div className="flex items-center gap-2">
            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${getEffortColor(item.effort)}`}>
                Effort: {item.effort}
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                {item.control}
            </span>
        </div>
        <Tooltip content="Source citations">
            <div className="flex items-center text-slate-400">
                <Icon name="file-text" size={14} className="mr-1" />
                <span>{item.sourceRefs.length}</span>
            </div>
        </Tooltip>
      </div>
    </Card>
  );
};

export default ItemCard;
