
import React, { createContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Plan, ImpactItem, ItemStatus } from '../types';
import { v4 as uuidv4 } from 'uuid';
import { TELEMETRY_PREFIX } from '../constants';

interface PlanContextType {
  plans: Plan[];
  activePlanId: string | null;
  activePlan: Plan | null;
  setActivePlanId: (id: string | null) => void;
  createPlan: (name: string, sourceContent?: string) => Plan;
  updatePlan: (updatedPlan: Plan) => void;
  updateItem: (itemId: string, updates: Partial<ImpactItem>) => void;
  setItems: (items: ImpactItem[]) => void;
  importPlan: (planObject: any) => void;
  saveSnapshot: () => void;
}

export const PlanContext = createContext<PlanContextType | undefined>(undefined);

const initialPlan: Plan = {
  id: uuidv4(),
  meta: {
    name: 'My First ImpactList',
    version: 'v1',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  items: [],
};

export const PlanProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [plans, setPlans] = useState<Plan[]>(() => {
    try {
      const savedPlans = localStorage.getItem('impactList_plans');
      if (savedPlans) {
        return JSON.parse(savedPlans);
      }
    } catch (e) {
      console.error('Failed to load plans from localStorage', e);
    }
    return [initialPlan];
  });

  const [activePlanId, setActivePlanId] = useState<string | null>(() => {
    try {
      const savedActiveId = localStorage.getItem('impactList_activePlanId');
      if (savedActiveId && plans.some(p => p.id === savedActiveId)) {
        return savedActiveId;
      }
    } catch (e) {
      console.error('Failed to load active plan ID from localStorage', e);
    }
    return plans.length > 0 ? plans[0].id : null;
  });

  const activePlan = plans.find(p => p.id === activePlanId) || null;

  const autosave = useCallback(() => {
    try {
      localStorage.setItem('impactList_plans', JSON.stringify(plans));
      if (activePlanId) {
        localStorage.setItem('impactList_activePlanId', activePlanId);
      }
      console.log(`${TELEMETRY_PREFIX} Autosaved`);
    } catch (e) {
      console.error('Failed to autosave plans', e);
    }
  }, [plans, activePlanId]);

  useEffect(() => {
    const timer = setTimeout(autosave, 5000);
    return () => clearTimeout(timer);
  }, [autosave]);

  const updatePlan = useCallback((updatedPlan: Plan) => {
    setPlans(prevPlans => prevPlans.map(p => p.id === updatedPlan.id ? { ...updatedPlan, meta: {...updatedPlan.meta, updatedAt: new Date().toISOString()} } : p));
  }, []);
  
  const setItems = useCallback((items: ImpactItem[]) => {
      if (!activePlan) return;
      const updatedPlan = { ...activePlan, items };
      updatePlan(updatedPlan);
  }, [activePlan, updatePlan]);

  const updateItem = useCallback((itemId: string, updates: Partial<ImpactItem>) => {
    if (!activePlan) return;
    console.log(`${TELEMETRY_PREFIX} triage_changed`);
    const newItems = activePlan.items.map(item =>
      item.id === itemId ? { ...item, ...updates } : item
    );
    const updatedPlan = { ...activePlan, items: newItems };
    updatePlan(updatedPlan);
  }, [activePlan, updatePlan]);

  const createPlan = (name: string, sourceContent?: string): Plan => {
    const newPlan: Plan = {
      id: uuidv4(),
      meta: {
        name,
        version: 'v1',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        sourceContent
      },
      items: [],
    };
    setPlans(prev => [...prev, newPlan]);
    setActivePlanId(newPlan.id);
    return newPlan;
  };

  const importPlan = (planObject: any) => {
    if (planObject?.meta?.version !== 'v1') {
      alert('Unsupported version: This plan file is not compatible with the current version of ImpactList.');
      return;
    }
    if (!planObject.id || !planObject.meta || !planObject.items) {
      alert('Invalid plan file format.');
      return;
    }

    const newPlan: Plan = planObject;
    setPlans(prev => {
      const existing = prev.find(p => p.id === newPlan.id);
      if (existing) {
        return prev.map(p => p.id === newPlan.id ? newPlan : p);
      }
      return [...prev, newPlan];
    });
    setActivePlanId(newPlan.id);
  };

  const saveSnapshot = () => {
    if (!activePlan) return;
    const snapshot = { ...activePlan, id: uuidv4(), meta: { ...activePlan.meta, name: `${activePlan.meta.name} (Snapshot)` } };
    setPlans(prev => [...prev, snapshot]);
    alert(`Snapshot "${snapshot.meta.name}" created!`);
  };

  const value = {
    plans,
    activePlanId,
    activePlan,
    setActivePlanId,
    createPlan,
    updatePlan,
    updateItem,
    setItems,
    importPlan,
    saveSnapshot,
  };

  // FIX: Rewrote JSX using React.createElement to avoid parsing errors in a .ts file.
  // This is a workaround for a likely project configuration issue (file should be .tsx).
  return React.createElement(PlanContext.Provider, { value }, children);
};
