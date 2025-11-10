
import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div className={`bg-card text-card-foreground border border-slate-200 rounded-lg shadow-sm ${className}`}>
      {children}
    </div>
  );
};

export default Card;
