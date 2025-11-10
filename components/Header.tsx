
import React, { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { usePlan } from '../hooks/usePlan';
import { exportPlanAsJson, exportPlanAsZip } from '../utils/exportUtils';
import { readJsonFile } from '../utils/fileUtils';
import Button from './ui/Button';
import Icon from './ui/Icon';
import Select from './ui/Select';
import Modal from './ui/Modal';
import Input from './ui/Input';

const Header: React.FC = () => {
  const { plans, activePlan, activePlanId, setActivePlanId, importPlan, saveSnapshot, createPlan } = usePlan();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newPlanName, setNewPlanName] = useState('');

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileImport = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      try {
        const planObject = await readJsonFile(file);
        importPlan(planObject);
      } catch (error) {
        alert(error instanceof Error ? error.message : 'Failed to import file.');
      }
    }
  };

  const handleCreatePlan = () => {
      if(newPlanName.trim()){
          createPlan(newPlanName.trim());
          setNewPlanName('');
          setIsModalOpen(false);
      }
  }

  return (
    <header className="bg-white border-b p-3 flex justify-between items-center z-10">
      <div className="flex items-center gap-4">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary">
          <Icon name="list-checks" />
          <span>ImpactList</span>
        </Link>
        <Select
          value={activePlanId || ''}
          onChange={(e) => setActivePlanId(e.target.value)}
          className="w-48"
        >
          {plans.map((plan) => (
            <option key={plan.id} value={plan.id}>
              {plan.meta.name}
            </option>
          ))}
        </Select>
        <Button variant="ghost" size="sm" onClick={() => setIsModalOpen(true)}>
            <Icon name="plus" size={16} className="mr-1"/> New Plan
        </Button>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="ghost" size="sm" onClick={saveSnapshot} disabled={!activePlan}>
            <Icon name="camera" size={16} className="mr-1"/> Save Snapshot
        </Button>
        <Button variant="ghost" size="sm" onClick={handleImportClick}>
            <Icon name="upload" size={16} className="mr-1"/> Import
        </Button>
        <input
            type="file"
            ref={fileInputRef}
            onChange={handleFileImport}
            className="hidden"
            accept=".json"
        />
        <Button variant="secondary" size="sm" onClick={() => activePlan && exportPlanAsZip(activePlan)} disabled={!activePlan}>
            <Icon name="download" size={16} className="mr-1"/> Export ZIP
        </Button>
        <Link to="/settings">
          <Button variant="ghost" size="sm">
            <Icon name="settings" size={16} />
          </Button>
        </Link>
      </div>
      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Create New Plan">
          <div className="space-y-4">
              <Input 
                value={newPlanName}
                onChange={(e) => setNewPlanName(e.target.value)}
                placeholder="Enter plan name"
              />
              <Button onClick={handleCreatePlan} className="w-full">Create Plan</Button>
          </div>
      </Modal>
    </header>
  );
};

export default Header;
