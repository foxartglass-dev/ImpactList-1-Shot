
import React, { useState } from 'react';
import { usePlan } from '../hooks/usePlan';
import { generateImpactItems } from '../services/geminiService';
import Button from './ui/Button';
import Input from './ui/Input';
import Textarea from './ui/Textarea';
import Icon from './ui/Icon';

const ContentIngestion: React.FC = () => {
  const [inputType, setInputType] = useState<'text' | 'file' | 'youtube'>('text');
  const [content, setContent] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { activePlan, setItems } = usePlan();

  const handleGenerate = async () => {
    if (!content || !activePlan) {
      setError('Please provide some content to analyze.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const newItems = await generateImpactItems(content, activePlan.items);
      setItems([...activePlan.items, ...newItems]);
      setContent('');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Failed to generate items.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // In a real app, you'd use a library to parse PDF/DOCX.
      // For this MVP, we'll treat them as text.
      const text = await file.text();
      setContent(text);
    }
  };

  const renderInput = () => {
    switch (inputType) {
      case 'text':
        return (
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your text, document, or meeting notes here..."
            rows={8}
            className="w-full"
          />
        );
      case 'file':
        return (
          <Input
            type="file"
            onChange={handleFileChange}
            accept=".pdf,.docx,.md,.txt"
            className="w-full"
          />
        );
      case 'youtube':
        return (
          <Input
            type="url"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Enter a public YouTube URL"
            className="w-full"
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="p-4 bg-white rounded-lg shadow mb-4">
      <div className="flex border-b mb-4">
        <button onClick={() => setInputType('text')} className={`px-4 py-2 text-sm font-medium ${inputType === 'text' ? 'border-b-2 border-primary text-primary' : 'text-slate-500'}`}>
          <Icon name="file-text" className="inline-block mr-2" size={16}/>Paste Text
        </button>
        <button onClick={() => setInputType('file')} className={`px-4 py-2 text-sm font-medium ${inputType === 'file' ? 'border-b-2 border-primary text-primary' : 'text-slate-500'}`}>
          <Icon name="upload-cloud" className="inline-block mr-2" size={16}/>Upload File
        </button>
        <button onClick={() => setInputType('youtube')} className={`px-4 py-2 text-sm font-medium ${inputType === 'youtube' ? 'border-b-2 border-primary text-primary' : 'text-slate-500'}`}>
           <Icon name="youtube" className="inline-block mr-2" size={16}/>YouTube URL
        </button>
      </div>
      <div className="space-y-4">
        {renderInput()}
        <Button onClick={handleGenerate} disabled={isLoading || !content} className="w-full">
          {isLoading ? <><Icon name="loader-2" className="animate-spin mr-2" size={16}/> Generating...</> : <><Icon name="sparkles" className="mr-2" size={16}/> Generate Impact Items</>}
        </Button>
        {error && <p className="text-red-500 text-sm">{error}</p>}
      </div>
    </div>
  );
};

export default ContentIngestion;
