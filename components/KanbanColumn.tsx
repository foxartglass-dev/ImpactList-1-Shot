
import React from 'react';
import { useDroppable } from '@dnd-kit/core';
import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { ImpactItem, ItemStatus } from '../types';
import ItemCard from './ItemCard';

interface KanbanColumnProps {
  status: ItemStatus;
  items: ImpactItem[];
  onSelectItem: (item: ImpactItem) => void;
}

const SortableItem: React.FC<{item: ImpactItem; onSelectItem: (item: ImpactItem) => void;}> = ({item, onSelectItem}) => {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition
    } = useSortable({id: item.id});
    
    const style = {
        transform: CSS.Transform.toString(transform),
        transition,
    };

    return (
        <div ref={setNodeRef} style={style} {...attributes} {...listeners}>
            <ItemCard item={item} onSelect={() => onSelectItem(item)} />
        </div>
    )
}

const KanbanColumn: React.FC<KanbanColumnProps> = ({ status, items, onSelectItem }) => {
  const { setNodeRef } = useDroppable({
    id: status,
  });

  const columnTitles = {
    [ItemStatus.Now]: '⚡️ Now',
    [ItemStatus.Next]: '⏳ Next',
    [ItemStatus.Later]: '🗓️ Later',
  };

  return (
    <SortableContext id={status} items={items} strategy={verticalListSortingStrategy}>
      <div ref={setNodeRef} className="bg-slate-100 rounded-lg p-4 h-full">
        <h3 className="font-bold text-lg mb-4">{columnTitles[status]} <span className="text-sm font-normal text-slate-500">{items.length}</span></h3>
        <div className="space-y-3 min-h-[200px]">
          {items.map((item) => (
             <SortableItem key={item.id} item={item} onSelectItem={onSelectItem} />
          ))}
        </div>
      </div>
    </SortableContext>
  );
};

export default KanbanColumn;
