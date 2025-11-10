
import React from 'react';
import { CoachResponse } from '../types';
import Tooltip from './ui/Tooltip';
import Icon from './ui/Icon';

interface CoachCitationsProps {
  refs: CoachResponse['refs'];
}

const CoachCitations: React.FC<CoachCitationsProps> = ({ refs }) => {
  if (!refs || refs.length === 0) {
    return null;
  }

  return (
    <div className="mt-4">
      <h4 className="text-sm font-semibold text-slate-600 mb-2">Sources:</h4>
      <div className="flex flex-wrap gap-2">
        {refs.map((ref, index) => (
          <Tooltip key={index} content={<p className="text-xs">{ref.snippet}</p>}>
            <span className="inline-flex items-center px-2 py-1 bg-slate-200 text-slate-700 text-xs font-medium rounded-md cursor-pointer">
              <Icon name="file-text" size={12} className="mr-1" />
              {ref.fileId}:{ref.chunk}
            </span>
          </Tooltip>
        ))}
      </div>
    </div>
  );
};

export default CoachCitations;
