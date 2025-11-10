
import React from 'react';
import Card from '../components/ui/Card';
import Input from '../components/ui/Input';
import Select from '../components/ui/Select';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';

const Settings: React.FC = () => {
  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <div className="space-y-8">
        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">AI Model Configuration</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Item Generation Model</label>
              <Select defaultValue="gemini-2.5-flash">
                <option>gemini-2.5-flash</option>
                <option>gemini-2.5-pro</option>
              </Select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">AI Coach Model</label>
              <Select defaultValue="gemini-2.5-flash">
                <option>gemini-2.5-flash</option>
                <option>gemini-2.5-pro</option>
              </Select>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-semibold mb-4">Prompt Overrides</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Item Generation Prompt</label>
              <Textarea
                rows={5}
                placeholder="Enter a custom system prompt for item generation..."
                defaultValue="Based on the following content, generate a list of 10-30 concise, non-overlapping, and actionable items..."
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">AI Coach System Prompt</label>
              <Textarea
                rows={5}
                placeholder="Enter a custom system prompt for the AI coach..."
                defaultValue="You are an expert project manager and coach. Your goal is to provide clear, actionable advice..."
              />
            </div>
          </div>
        </Card>
        
        <div className="flex justify-end">
            <Button>Save Settings</Button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
