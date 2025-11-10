
import React, { useState } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { usePlan } from '../hooks/usePlan';
import { ItemStatus, ImpactItem } from '../types';
import KanbanColumn from './KanbanColumn';
import { KANBAN_COLUMNS } from '../constants';

interface KanbanBoardProps {
  onSelectItem: (item: ImpactItem) => void;
}

const KanbanBoard: React.FC<KanbanBoardProps> = ({ onSelectItem }) => {
  const { activePlan, setItems } = usePlan();
  const items = activePlan?.items || [];

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
        const activeItem = items.find(i => i.id === active.id);
        const overContainer = over.data.current?.sortable.containerId;
      
        if (activeItem && overContainer && Object.values(ItemStatus).includes(overContainer)) {
            const newItems = items.map(i => i.id === active.id ? {...i, status: overContainer as ItemStatus} : i);
            
            const oldIndex = items.findIndex(i => i.id === active.id);
            const newIndex = items.findIndex(i => i.id === over.id);

            // Reorder logic
            const reorderedItems = Array.from(newItems);
            const [movedItem] = reorderedItems.splice(oldIndex, 1);
            reorderedItems.splice(newIndex, 0, movedItem);

            setItems(reorderedItems);
        }
    }
  };

  const itemsById = items.reduce((acc, item) => ({...acc, [item.id]: item}), {});

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {KANBAN_COLUMNS.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            items={items.filter((item) => item.status === status)}
            onSelectItem={onSelectItem}
          />
        ))}
      </div>
    </DndContext>
  );
};

export default KanbanBoard;
