
import React, { useState, useEffect } from 'react';
import { ImpactItem, CoachResponse } from '../types';
import { getCoachResponse } from '../services/geminiService';
import { usePlan } from '../hooks/usePlan';
import Button from './ui/Button';
import Icon from './ui/Icon';
import CoachCitations from './CoachCitations';

interface CoachPanelProps {
  item: ImpactItem | null;
  onClose: () => void;
}

const QUICK_PROMPTS = ["What's the first step?", "What are the risks?", "How do I know when it's done?"];

const CoachPanel: React.FC<CoachPanelProps> = ({ item, onClose }) => {
  const [history, setHistory] = useState<CoachResponse[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const { plans, activePlan } = usePlan();

  useEffect(() => {
    if (item) {
      setHistory(item.coachHistory || []);
    } else {
      setHistory([]);
    }
  }, [item]);

  const handleSubmit = async (prompt?: string) => {
    const finalQuery = prompt || query;
    if (!item || !finalQuery) return;

    setIsLoading(true);
    setError(null);
    try {
      const response = await getCoachResponse(item, finalQuery, plans);
      setHistory(prev => [...prev, response]);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      // Keep last good answer
    } finally {
      setIsLoading(false);
      setQuery('');
    }
  };
  
  const lastResponse = history.length > 0 ? history[history.length - 1] : null;

  if (!item) {
    return null;
  }

  return (
    <div className="fixed top-0 right-0 h-full w-full md:w-1/3 bg-white shadow-2xl z-40 transform transition-transform duration-300 ease-in-out flex flex-col"
         style={{ transform: item ? 'translateX(0)' : 'translateX(100%)' }}>
      <div className="p-4 border-b flex justify-between items-center bg-slate-50">
        <div>
           <h2 className="text-lg font-bold text-primary">AI Coach</h2>
           <p className="text-sm text-slate-600 truncate" title={item.title}>{item.title}</p>
        </div>
        <Button variant="ghost" size="sm" onClick={onClose} aria-label="Close coach panel">
          <Icon name="x" />
        </Button>
      </div>

      <div className="flex-grow p-4 overflow-y-auto">
        {history.length === 0 && !isLoading && (
            <div className="text-center text-slate-500 mt-8">
                <Icon name="sparkles" size={48} className="mx-auto mb-4 text-primary" />
                <p>Ask anything about this task to get started.</p>
            </div>
        )}

        {lastResponse && (
            <div className="space-y-4 text-sm">
                <p>{lastResponse.answer}</p>
                <div className="p-3 bg-slate-50 rounded-lg">
                    <h4 className="font-semibold mb-1">First Moves</h4>
                    <ul className="list-disc list-inside text-slate-700">
                        {lastResponse.first_moves.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                </div>
                 <div className="p-3 bg-red-50 rounded-lg">
                    <h4 className="font-semibold mb-1 text-red-800">Risks</h4>
                    <ul className="list-disc list-inside text-red-700">
                        {lastResponse.risks.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                </div>
                <div className="p-3 bg-green-50 rounded-lg">
                    <h4 className="font-semibold mb-1 text-green-800">Done When...</h4>
                    <ul className="list-disc list-inside text-green-700">
                        {lastResponse.done_when.map((s, i) => <li key={i}>{s}</li>)}
                    </ul>
                </div>
                <CoachCitations refs={lastResponse.refs} />
            </div>
        )}
        {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
      </div>

      <div className="p-4 border-t bg-slate-50">
        <div className="flex gap-2 mb-2 flex-wrap">
          {QUICK_PROMPTS.map(p => (
            <Button key={p} variant="ghost" size="sm" onClick={() => handleSubmit(p)} className="bg-slate-200 !text-xs">
              {p}
            </Button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
            placeholder="Ask the coach a question..."
            className="flex-grow h-10 w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
            disabled={isLoading}
          />
          <Button onClick={() => handleSubmit()} disabled={isLoading || !query}>
            {isLoading ? <Icon name="loader-2" className="animate-spin" /> : <Icon name="send" />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CoachPanel;
